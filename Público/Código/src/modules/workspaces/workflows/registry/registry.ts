import { isWorkflowSourceExtension } from "../document/format";
import { enclosingFolder, isWorkspaceManifestPath, WORKSPACES_ROOT, workspaceFolderForFile } from "../../packages/manifest/format";
import { extractWorkflowEntries, type WorkflowEntry } from "./entries";
import { WorkflowLookup } from "./lookup";

type Source = { path: string; extension: string };
type VaultSource<File> = { getFiles: () => File[]; cachedRead: (file: File) => Promise<string> };

const empty = new WorkflowLookup([]);

export function isInWorkspaces(path: string): boolean {
  return path === WORKSPACES_ROOT || path.startsWith(`${WORKSPACES_ROOT}/`);
}

export class WorkflowRegistry<File extends Source> {
  private readonly manifests = new Set<string>();
  private readonly sources = new Map<string, { file: File; entries?: Promise<WorkflowEntry[]> }>();
  private index?: Promise<WorkflowLookup>;
  private loaded = false;

  constructor(private readonly vault: VaultSource<File>, private readonly parseYaml: (source: string) => unknown) {}

  async lookup(enabled: boolean): Promise<WorkflowLookup> {
    if (!enabled) return empty;
    if (!this.loaded) {
      this.loaded = true;
      for (const file of this.vault.getFiles()) this.track(file);
    }
    const pending = this.index ?? this.rebuild();
    this.index = pending;
    const lookup = await pending;
    return pending === this.index ? lookup : this.lookup(enabled);
  }

  change(file: File): void {
    if (!this.loaded) return;
    this.track(file);
  }

  remove(path: string): void {
    if (!this.loaded || !isInWorkspaces(path)) return;
    for (const file of this.sources.keys()) {
      if (file === path || file.startsWith(`${path}/`)) {
        this.sources.delete(file);
        this.index = undefined;
      }
    }
    for (const folder of this.manifests) {
      if (folder === path || folder.startsWith(`${path}/`)
        || (isWorkspaceManifestPath(path) && enclosingFolder(path) === folder)) {
        this.manifests.delete(folder);
        this.index = undefined;
      }
    }
  }

  private track(file: File): void {
    if (!isInWorkspaces(file.path)) return;
    if (isWorkspaceManifestPath(file.path)) {
      const folder = enclosingFolder(file.path);
      if (folder && !this.manifests.has(folder)) {
        this.manifests.add(folder);
        this.index = undefined;
      }
    } else if (isWorkflowSourceExtension(file.extension)) {
      this.sources.set(file.path, { file });
      this.index = undefined;
    }
  }

  private async rebuild(): Promise<WorkflowLookup> {
    const entries: Promise<WorkflowEntry[]>[] = [];
    for (const [path, source] of this.sources) {
      if (!workspaceFolderForFile(path, (folder) => this.manifests.has(folder))) continue;
      source.entries ??= this.vault.cachedRead(source.file)
        .then((raw) => extractWorkflowEntries(path, raw, this.parseYaml))
        .catch(() => {
          source.entries = undefined;
          return [];
        });
      entries.push(source.entries);
    }
    return new WorkflowLookup((await Promise.all(entries)).flat());
  }
}
