import { Modal, Notice, Setting, TFile, type App } from "obsidian";
import { t } from "../../../core/i18n";
import { ensureFolderTree } from "../../../core/runtime/vault-path";
import type VaultEnginePlugin from "../../../main";
import { applyDocumentMoves, DOCUMENT_EXTENSIONS, normalizeLinkTargets, planDocumentMoves, undoDocumentMovesDetailed, validateDocumentMoves, type DocumentMove, type MoveHost } from "../scaffold/document-moves";

class ReplaceJournalModal extends Modal {
  private confirmed = false;

  constructor(
    app: App,
    private readonly count: number,
    private readonly onConfirm: () => void,
    private readonly onCancel: () => void,
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h2", { text: t("vs.move.replaceTitle") });
    contentEl.createEl("p", { text: t("vs.move.replaceBody", { count: this.count }) });
    new Setting(contentEl)
      .addButton((button) => button.setButtonText(t("common.cancel")).onClick(() => this.close()))
      .addButton((button) =>
        button
          .setButtonText(t("vs.move.replaceConfirm"))
          .setDestructive()
          .onClick(() => {
            this.confirmed = true;
            this.close();
            this.onConfirm();
          }),
      );
  }

  onClose(): void {
    this.contentEl.empty();
    if (!this.confirmed) this.onCancel();
  }
}

function confirmReplaceJournal(app: App, count: number): Promise<boolean> {
  return new Promise((resolve) => {
    let decided = false;
    new ReplaceJournalModal(
      app,
      count,
      () => {
        decided = true;
        resolve(true);
      },
      () => {
        if (!decided) resolve(false);
      },
    ).open();
  });
}

async function sha256(data: BufferSource): Promise<string> {
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function fingerprint(plugin: VaultEnginePlugin, path: string): Promise<string> {
  return sha256(await plugin.app.vault.adapter.readBinary(path));
}

/** Hash de Markdown sin destinos de enlace, para tolerar reescrituras de Obsidian. */
async function linkFingerprint(
  plugin: VaultEnginePlugin,
  path: string,
): Promise<string | undefined> {
  if (!/\.md$/i.test(path)) return undefined;
  try {
    const text = await plugin.app.vault.adapter.read(path);
    return await sha256(new TextEncoder().encode(normalizeLinkTargets(text)));
  } catch {
    return undefined;
  }
}

export function openDocumentMoves(plugin: VaultEnginePlugin): void {
  if (!plugin.projectVault) { new Notice(t("vs.panel.noSnapshot")); return; }
  new DocumentMovesModal(plugin).open();
}

let movingDocuments = false;

class DocumentMovesModal extends Modal {
  private moves: DocumentMove[] = [];
  private roots: string[] = [];
  private excludedRoots: string[] = [];
  private includeSubfolders = false;
  private busy = false;
  private message = "";

  constructor(private readonly plugin: VaultEnginePlugin) { super(plugin.app); }

  onOpen(): void {
    const project = this.plugin.projectVault;
    if (!project) { this.close(); return; }
    this.roots = project.subvaults.filter((sub) => sub.protocol.type === "documental").map((sub) => sub.path);
    const privateRoot = project.subvaults.find((sub) => sub.protocol.type === "documental" && sub.protocol.zone === "private")?.path;
    if (!privateRoot) { new Notice(t("vs.move.noPrivate")); this.close(); return; }
    this.excludedRoots = [
      ...Object.values(project.protocol.zones),
      ...project.subvaults.map((sub) => sub.path),
      this.app.vault.configDir,
    ];
    this.scan(privateRoot);
    this.render();
  }

  /** Recalcula las propuestas con el alcance actual (P192). */
  private scan(privateRoot?: string): void {
    const project = this.plugin.projectVault;
    if (!project) return;
    const destination = privateRoot
      ?? project.subvaults.find((sub) => sub.protocol.type === "documental" && sub.protocol.zone === "private")?.path;
    if (!destination) return;
    this.moves = planDocumentMoves(
      this.app.vault.getFiles().map((file) => file.path),
      destination,
      { includeSubfolders: this.includeSubfolders, excludeRoots: this.excludedRoots },
    );
  }

  onClose(): void { this.contentEl.empty(); }

  private render(): void {
    const el = this.contentEl;
    el.empty();
    this.titleEl.setText(t("vs.move.title"));
    el.createEl("p", { text: t("vs.move.intro") });
    if (this.message) el.createEl("p", { text: this.message });
    new Setting(el)
      .setName(t("vs.move.includeSubfolders"))
      .setDesc(t("vs.move.includeSubfoldersDesc"))
      .addToggle((toggle) =>
        toggle.setValue(this.includeSubfolders).onChange((value) => {
          this.includeSubfolders = value;
          this.message = "";
          this.scan();
          this.render();
        }),
      );
    if (!this.moves.length) {
      el.createEl("p", {
        text: t(this.includeSubfolders ? "vs.move.emptyAll" : "vs.move.emptyRoot", {
          extensions: DOCUMENT_EXTENSIONS.join(", "),
        }),
      });
    }
    const groups = new Map<string, DocumentMove[]>();
    for (const move of this.moves) {
      const folder = move.source.includes("/")
        ? move.source.slice(0, move.source.lastIndexOf("/"))
        : "";
      const list = groups.get(folder) ?? [];
      list.push(move);
      groups.set(folder, list);
    }
    for (const [folder, moves] of groups) {
      if (this.includeSubfolders) {
        el.createEl("h3", { text: folder || t("vs.move.rootFolder") });
      }
      for (const move of moves) {
        new Setting(el).setName(move.source).addToggle((toggle) => toggle.setValue(move.selected).onChange((value) => { move.selected = value; }))
          .addText((text) => text.setValue(move.destination).onChange((value) => { move.destination = value; }));
      }
    }
    new Setting(el).addButton((button) => button.setButtonText(t("common.cancel")).onClick(() => this.close()))
      .addButton((button) => button.setButtonText(t("vs.move.undo")).setDisabled(this.busy || !this.plugin.settings.documentMoveJournal?.length)
        .onClick(() => { void this.undo(); }))
      .addButton((button) => button.setButtonText(t("vs.move.apply")).setCta().setDisabled(this.busy || !this.moves.length)
        .onClick(() => { void this.apply(); }));
  }

  private moveHost(): MoveHost {
    return {
      exists: (path) => this.app.vault.adapter.exists(path),
      hash: (path) => fingerprint(this.plugin, path),
      linkHash: (path) => linkFingerprint(this.plugin, path),
      prepare: (destination) => ensureFolderTree(this.app.vault, destination.slice(0, destination.lastIndexOf("/"))),
      rename: async (source, destination) => {
        const file = this.app.vault.getAbstractFileByPath(source);
        if (!(file instanceof TFile)) throw new Error(source);
        await this.app.fileManager.renameFile(file, destination);
      },
      save: async () => { await this.plugin.saveSettings(); },
    };
  }

  private async apply(): Promise<void> {
    if (this.busy || movingDocuments) return;
    // P193: sustituir un diario sin deshacer pierde el deshacer; se confirma.
    const previous = this.plugin.settings.documentMoveJournal ?? [];
    if (previous.length && !(await confirmReplaceJournal(this.app, previous.length))) return;
    this.busy = true;
    movingDocuments = true;
    try {
      const selected = this.moves.filter((move) => move.selected);
      if (!selected.length) { this.message = t("vs.move.select"); return; }
      if (this.plugin.settings.documentMoveJournal?.some((entry) => entry.pending)) { this.message = t("vs.move.recovery"); return; }
      const errors = await validateDocumentMoves(selected, this.roots, (path) => this.app.vault.adapter.exists(path));
      if (errors.length) { this.message = t("vs.move.conflicts", { paths: errors.join(", ") }); return; }
      const journal = this.plugin.settings.documentMoveJournal ?? [];
      this.plugin.settings.documentMoveJournal = journal;
      await applyDocumentMoves(selected, journal, this.moveHost());
      this.moves = [];
      this.message = t("vs.move.done", { count: selected.length });
    } catch (error) { this.message = `${t("common.error")}: ${error instanceof Error ? error.message : String(error)}. ${t("vs.move.recovery")}`; }
    finally { movingDocuments = false; this.busy = false; this.render(); }
  }

  private async undo(): Promise<void> {
    if (this.busy || movingDocuments) return;
    this.busy = true;
    movingDocuments = true;
    try {
      const journal = this.plugin.settings.documentMoveJournal ?? [];
      const result = await undoDocumentMovesDetailed(journal, this.moveHost());
      this.scan();
      if (result.conflicts.length) {
        this.message = t("vs.move.undoConflicts", { paths: result.conflicts.join(", ") });
      } else {
        const parts = [t("vs.move.undone")];
        if (result.alreadyHome.length) {
          parts.push(t("vs.move.undoAlreadyHome", { files: result.alreadyHome.join(", ") }));
        }
        this.message = parts.join(" ");
      }
    } catch (error) { this.message = `${t("common.error")}: ${error instanceof Error ? error.message : String(error)}. ${t("vs.move.recovery")}`; }
    finally { movingDocuments = false; this.busy = false; this.render(); }
  }
}
