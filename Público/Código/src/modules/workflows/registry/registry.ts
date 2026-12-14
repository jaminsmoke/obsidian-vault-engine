import { isUnderLogical } from "../../vault-system";
import { isWorkflowSourceExtension } from "../kismet/document/format";
import { extractDocumentEntries, type DocumentScan } from "./entries";
import { WorkflowLookup } from "./lookup";
import { isPathInside } from "../../../core/data/paths/inside";

type Source = { path: string; extension: string };
type VaultSource<File> = { getFiles: () => File[]; cachedRead: (file: File) => Promise<string> };

const empty = new WorkflowLookup([]);

/** True si la ruta vive bajo Público/Lógica o Privado/Lógica. */
export function isInLogicalRoots(path: string): boolean {
  return isUnderLogical(path);
}

export class WorkflowRegistry<File extends Source> {
  private readonly sources = new Map<string, { file: File; entries?: Promise<DocumentScan> }>();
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
    if (!this.loaded || !isInLogicalRoots(path)) return;
    for (const file of this.sources.keys()) {
      if (isPathInside(file, path)) {
        this.sources.delete(file);
        this.index = undefined;
      }
    }
  }

  private track(file: File): void {
    if (!isInLogicalRoots(file.path)) return;
    if (isWorkflowSourceExtension(file.extension)) {
      this.sources.set(file.path, { file });
      this.index = undefined;
    }
  }

  private async rebuild(): Promise<WorkflowLookup> {
    const scans: Promise<DocumentScan>[] = [];
    for (const [path, source] of this.sources) {
      source.entries ??= this.vault.cachedRead(source.file)
        .then((raw) => extractDocumentEntries(path, raw, this.parseYaml))
        .catch(() => {
          source.entries = undefined;
          return { entries: [], subscriptions: [] };
        });
      scans.push(source.entries);
    }
    const ready = await Promise.all(scans);
    return new WorkflowLookup(ready.flatMap((scan) => scan.entries), ready.flatMap((scan) => scan.subscriptions));
  }
}
