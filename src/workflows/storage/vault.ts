import { TFile, TFolder, normalizePath, parseYaml, type App, type Vault } from "obsidian";
import { WORKSPACES_ROOT } from "../workspace/format";
import { isWorkspacePackageFolder } from "../workspace/package";
import { manifestName, isProjectionManifest, rowFilePattern, type BaseProjection } from "./rows";
import { publishPrepared } from "./swap";

async function ensureFolder(vault: Vault, path: string): Promise<void> {
  const item = vault.getAbstractFileByPath(path);
  if (item instanceof TFolder) return;
  if (item) throw new Error(`Se esperaba una carpeta en ${path}.`);
  await vault.createFolder(path);
}

function folder(vault: Vault, path: string): TFolder | undefined {
  const item = vault.getAbstractFileByPath(path);
  if (!item) return;
  if (!(item instanceof TFolder)) throw new Error(`Se esperaba una carpeta en ${path}.`);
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
  throw new Error(`La carpeta ${path} contiene datos ajenos a esta publicación.`);
}

export async function publishBaseRows(
  app: App, canvas: TFile, source: BaseProjection, checkScope: () => void,
): Promise<void> {
  const { vault, fileManager } = app;
  const parent = canvas.parent?.path;
  if (!parent?.startsWith(`${WORKSPACES_ROOT}/`) || !isWorkspacePackageFolder(app.vault, parent)
    || !/^[a-z][a-z0-9_-]*$/.test(source.output)) {
    throw new Error(`La Base se publica dentro de un workspace en ${WORKSPACES_ROOT}/ (con workspace.json).`);
  }
  const root = normalizePath(`${parent}/_datos`);
  const output = normalizePath(`${root}/${source.output}`);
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
        if (!dir) throw new Error(`No se encontró la carpeta de publicación ${from}.`);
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
