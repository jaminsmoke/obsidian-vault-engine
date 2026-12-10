import { TFile, TFolder, normalizePath, parseYaml, type App, type Vault } from "obsidian";
import { t } from "../../../../core/i18n";
import { ensureLeafFolder } from "../../../../core/runtime/vault-path";
import { WORKSPACES_ROOT } from "../../packages/manifest/format";
import { isWorkspacePackageFolder } from "../../packages/manifest/package";
import { manifestName, isProjectionManifest, rowFilePattern, type BaseProjection } from "./rows";
import { publishPrepared } from "./swap";
import { BasePublications } from "./publications";

const publications = new WeakMap<Vault, BasePublications>();

async function ensureFolder(vault: Vault, path: string): Promise<void> {
  try {
    await ensureLeafFolder(vault, path, (folderPath) => new Error(t("wfe.expectedFolder", { path: folderPath })));
  } catch (error) {
    if (!(vault.getAbstractFileByPath(path) instanceof TFolder)) throw error;
  }
}

function folder(vault: Vault, path: string): TFolder | undefined {
  const item = vault.getAbstractFileByPath(path);
  if (!item) return;
  if (!(item instanceof TFolder)) throw new Error(t("wfe.expectedFolder", { path }));
  return item;
}

function consistsOfRows(dir: TFolder): boolean {
  return dir.children.every((file) => file instanceof TFile
    && (file.name === manifestName || rowFilePattern.test(file.name)));
}

async function owned(vault: Vault, path: string, source: BaseProjection): Promise<TFolder | undefined> {
  const dir = folder(vault, path);
  if (!dir) return;
  const manifest = dir.children.find((file) => file.name === manifestName);
  if (manifest instanceof TFile && consistsOfRows(dir)) {
    const text = await vault.read(manifest);
    const yaml = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1];
    if (yaml && isProjectionManifest(parseYaml(yaml) as unknown, source)) return dir;
  }
  throw new Error(t("wfe.foreignData", { path }));
}

export async function publishBaseRows(
  app: App, canvas: TFile, source: BaseProjection, checkScope: () => void,
): Promise<void> {
  const { vault } = app;
  const parent = canvas.parent?.path;
  if (!parent?.startsWith(`${WORKSPACES_ROOT}/`) || !isWorkspacePackageFolder(app.vault, parent)
    || !/^[a-z][a-z0-9_-]*$/.test(source.output)) {
    throw new Error(t("wfe.baseInWorkspace", { root: WORKSPACES_ROOT }));
  }
  const root = normalizePath(`${parent}/_datos`);
  const output = normalizePath(`${root}/${source.output}`);
  let queue = publications.get(vault);
  if (!queue) {
    queue = new BasePublications();
    publications.set(vault, queue);
  }
  await queue.enqueue(output, () => writePublication(app, root, output, source, checkScope));
}

async function writePublication(
  { vault, fileManager }: App, root: string, output: string, source: BaseProjection, checkScope: () => void,
): Promise<void> {
  const paths = {
    prepared: `${output}/pendiente-${window.crypto.randomUUID()}`,
    current: `${output}/actual`,
    previous: `${output}/anterior`,
  };
  checkScope();
  await ensureFolder(vault, root);
  await ensureFolder(vault, output);
  await vault.createFolder(paths.prepared);
  try {
    for (const row of source.rows) {
      checkScope();
      await vault.create(`${paths.prepared}/${row.name}`, row.content);
    }
    await vault.create(`${paths.prepared}/${manifestName}`, source.manifest);
    await publishPrepared({
      exists: async (path) => Boolean(await owned(vault, path, source)),
      move: async (from, to) => {
        const dir = await owned(vault, from, source);
        if (!dir) throw new Error(t("wfe.publishFolderMissing", { path: from }));
        await vault.rename(dir, to);
      },
      recycle: async (path) => {
        const dir = await owned(vault, path, source);
        if (dir) await fileManager.trashFile(dir);
      },
    }, paths, checkScope);
  } catch (error) {
    const prepared = folder(vault, paths.prepared);
    if (prepared && consistsOfRows(prepared)) await fileManager.trashFile(prepared).catch(() => {});
    throw error;
  }
}
