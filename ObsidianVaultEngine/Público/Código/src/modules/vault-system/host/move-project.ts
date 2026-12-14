import { Modal, Notice, Setting, TFolder, type App } from "obsidian";
import { t } from "../../../core/i18n";
import { posix } from "../../../core/data/paths/posix";
import { errorMessage } from "../../../core/runtime/errors";
import type VaultEnginePlugin from "../../../main";
import { PROJECT_VAULT_PROTOCOL_NAME } from "../model/paths";
import { parseProjectVaultProtocol, serializeProjectVaultProtocol } from "../protocol/format";
import { discoverProjectVaultFromAppAsync } from "./obsidian";
import { planProjectMove, rewriteProjectPaths, stripProjectRoot } from "./move-plan";
import { refreshProjectVaultExplorer } from "./explorer/explorer-refresh";

/** Nombres de la raíz del vault, sin la carpeta de configuración. */
export function rootEntryNames(app: App): string[] {
  return app.vault.getRoot().children
    .map((child) => child.name)
    .filter((name) => name !== app.vault.configDir);
}

/** Mueve el proyecto a una carpeta real y reescribe las rutas guardadas (P274). */
export async function moveProjectToFolder(plugin: VaultEnginePlugin, root: string): Promise<void> {
  const app = plugin.app;
  const snapshot = plugin.projectVault;
  if (!snapshot) throw new Error(t("vs.moveRoot.noProject"));
  if (snapshot.root) throw new Error(t("vs.moveRoot.alreadyMoved", { root: snapshot.root }));

  const plan = planProjectMove(app.vault.getRoot().children.map((child) => child.name), root, app.vault.configDir);
  if (!plan.moves.length) throw new Error(t("vs.moveRoot.nothing"));
  if (app.vault.getAbstractFileByPath(posix(root))) {
    throw new Error(t("vs.moveRoot.exists", { root }));
  }

  await app.vault.createFolder(posix(root));
  const zones = [snapshot.protocol.zones.private, snapshot.protocol.zones.public];
  const moved: string[] = [];
  for (const move of plan.moves) {
    const entry = app.vault.getAbstractFileByPath(move.from);
    if (!entry) continue;
    await app.fileManager.renameFile(entry, move.to);
    moved.push(move.from);
  }

  // Rutas guardadas dentro de los workflows: suscripciones, `workflow:` y `call`.
  for (const file of app.vault.getMarkdownFiles()) {
    if (!file.path.endsWith(".workflow")) continue;
    const text = await app.vault.read(file);
    const next = rewriteProjectPaths(text, zones, root);
    if (next !== text) await app.vault.modify(file, next);
  }

  const protocol = parseProjectVaultProtocol(await app.vault.adapter.read(PROJECT_VAULT_PROTOCOL_NAME));
  const extended = {
    ...protocol,
    zones: { private: zones[0] ?? "Privado", public: zones[1] ?? "Público" },
    root,
  };
  await app.vault.adapter.write(PROJECT_VAULT_PROTOCOL_NAME, serializeProjectVaultProtocol(extended));
  plugin.projectVault = await discoverProjectVaultFromAppAsync(app);
  refreshProjectVaultExplorer();
  new Notice(t("vs.moveRoot.done", { count: moved.length, root }), 8000);
}

/** Deshace la mudanza: devuelve las entradas a la raíz y quita `root` (P275). */
export async function undoProjectMove(plugin: VaultEnginePlugin): Promise<void> {
  const app = plugin.app;
  const root = plugin.projectVault?.root;
  if (!root) throw new Error(t("vs.moveRoot.noRoot"));
  const folder = app.vault.getAbstractFileByPath(posix(root));
  if (!folder) throw new Error(t("vs.moveRoot.noFolder", { root }));
  const children = folder instanceof TFolder ? [...folder.children] : [];
  for (const child of children) {
    if (app.vault.getAbstractFileByPath(child.name)) throw new Error(t("vs.moveRoot.conflict", { name: child.name }));
  }
  for (const child of children) await app.fileManager.renameFile(child, child.name);
  await app.fileManager.trashFile(folder);

  for (const file of app.vault.getMarkdownFiles()) {
    if (!file.path.endsWith(".workflow")) continue;
    const text = await app.vault.read(file);
    const next = stripProjectRoot(text, root);
    if (next !== text) await app.vault.modify(file, next);
  }

  const protocol = parseProjectVaultProtocol(await app.vault.adapter.read(PROJECT_VAULT_PROTOCOL_NAME));
  const { root: _omit, ...rest } = protocol;
  await app.vault.adapter.write(PROJECT_VAULT_PROTOCOL_NAME, serializeProjectVaultProtocol(rest));
  plugin.projectVault = await discoverProjectVaultFromAppAsync(app);
  refreshProjectVaultExplorer();
  new Notice(t("vs.moveRoot.undone", { count: children.length }), 8000);
}

/** Modal con el nombre de la carpeta; avisa de lo que se mueve (P274). */
class MoveProjectModal extends Modal {
  private name: string;

  constructor(private readonly plugin: VaultEnginePlugin, root: string) {
    super(plugin.app);
    this.name = root;
  }

  override onOpen(): void {
    this.titleEl.setText(t("vs.moveRoot.dialogTitle"));
    const plan = planProjectMove(
      this.app.vault.getRoot().children.map((child) => child.name),
      this.name,
      this.app.vault.configDir,
    );
    this.contentEl.createEl("p", { text: t("vs.moveRoot.preview", { count: plan.moves.length }) });
    new Setting(this.contentEl)
      .setName(t("vs.moveRoot.folder"))
      .addText((text) => text.setValue(this.name).onChange((value) => {
        this.name = value;
      }));
    new Setting(this.contentEl)
      .addButton((button) => button.setButtonText(t("vs.moveRoot.cancel")).onClick(() => this.close()))
      .addButton((button) => button.setButtonText(t("vs.moveRoot.confirm")).setCta().onClick(() => {
        void this.run();
      }));
  }

  private async run(): Promise<void> {
    this.close();
    try {
      await moveProjectToFolder(this.plugin, this.name.trim());
    } catch (error) {
      new Notice(errorMessage(error), 8000);
    }
  }
}

export function openMoveProjectModal(plugin: VaultEnginePlugin): void {
  const root = plugin.projectVault?.protocol.title.trim() || plugin.app.vault.getName();
  new MoveProjectModal(plugin, posix(root)).open();
}
