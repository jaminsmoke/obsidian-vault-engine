import { Modal, Notice, Setting, TFile, setIcon, type App } from "obsidian";
import { t } from "../../../core/i18n";
import { ensureFolderTree } from "../../../core/runtime/vault-path";
import type VaultEnginePlugin from "../../../main";
import { applyDocumentMoves, DOCUMENT_EXTENSIONS, normalizeLinkTargets, planDocumentMoves, selectedMoveCount, setMovesSelected, undoDocumentMovesDetailed, validateDocumentMoves, type DocumentMove, type MoveHost } from "../moves/move-journal";
import { errorText } from "./notices";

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
    this.modalEl.addClass("ve-moves-modal");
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
    el.createEl("p", { cls: "ve-moves-intro", text: t("vs.move.intro") });
    if (this.message) el.createEl("p", { cls: "ve-moves-message", text: this.message });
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
    const toolbar = el.createDiv({ cls: "ve-moves-toolbar" });
    const counter = toolbar.createSpan({ cls: "ve-moves-counter" });
    const selectAll = toolbar.createEl("button", { cls: "ve-ghost-button", text: t("vs.move.selectAll"), type: "button" });
    const selectNone = toolbar.createEl("button", { cls: "ve-ghost-button", text: t("vs.move.selectNone"), type: "button" });
    if (!this.moves.length) toolbar.hide();
    selectAll.addEventListener("click", () => { setMovesSelected(this.moves, true); this.render(); });
    selectNone.addEventListener("click", () => { setMovesSelected(this.moves, false); this.render(); });

    const groups = new Map<string, DocumentMove[]>();
    for (const move of this.moves) {
      const folder = move.source.includes("/")
        ? move.source.slice(0, move.source.lastIndexOf("/"))
        : "";
      const list = groups.get(folder) ?? [];
      list.push(move);
      groups.set(folder, list);
    }
    const list = el.createDiv({ cls: "ve-moves-list" });
    for (const [folder, moves] of groups) {
      if (this.includeSubfolders) {
        list.createEl("h3", { cls: "ve-moves-group", text: folder || t("vs.move.rootFolder") });
      }
      for (const move of moves) {
        const row = new Setting(list).setName(move.source.slice(move.source.lastIndexOf("/") + 1));
        row.settingEl.addClass("ve-moves-row");
        row.nameEl.setAttribute("title", move.source);
        const arrow = row.controlEl.createSpan({ cls: "ve-moves-arrow" });
        setIcon(arrow, "arrow-right");
        row
          .addText((text) => {
            text.setValue(move.destination).onChange((value) => {
              move.destination = value;
              text.inputEl.setAttribute("title", value);
            });
            text.inputEl.setAttribute("title", move.destination);
            text.inputEl.setAttribute("aria-label", t("vs.move.destinationOf", { file: move.source }));
          })
          .addToggle((toggle) => {
            toggle.setValue(move.selected).onChange((value) => {
              move.selected = value;
              sync();
            });
            toggle.toggleEl.setAttribute("aria-label", t("vs.move.includeFile", { file: move.source }));
          });
      }
    }

    const footer = el.createDiv({ cls: "ve-moves-footer" });
    const journalCount = this.plugin.settings.documentMoveJournal?.length ?? 0;
    const undo = footer.createEl("button", { cls: "ve-ghost-button ve-moves-undo", type: "button" });
    setIcon(undo.createSpan({ cls: "ve-moves-undo-icon" }), "undo-2");
    undo.createSpan({ text: t("vs.move.undo") });
    undo.disabled = this.busy || !journalCount;
    undo.setAttribute("title", journalCount ? t("vs.move.undoDesc", { count: journalCount }) : t("vs.move.undoNone"));
    undo.addEventListener("click", () => { void this.undo(); });
    const actions = footer.createDiv({ cls: "ve-moves-footer-actions" });
    const cancel = actions.createEl("button", { text: t("common.cancel"), type: "button" });
    cancel.addEventListener("click", () => this.close());
    const apply = actions.createEl("button", { cls: "mod-cta", text: t("vs.move.apply"), type: "button" });
    apply.addEventListener("click", () => { void this.apply(); });

    const sync = (): void => {
      const selected = selectedMoveCount(this.moves);
      counter.setText(t("vs.move.selectedCount", { selected, total: this.moves.length }));
      selectAll.disabled = selected === this.moves.length;
      selectNone.disabled = selected === 0;
      apply.disabled = this.busy || selected === 0;
    };
    sync();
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
    } catch (error) { this.message = `${errorText(error)}. ${t("vs.move.recovery")}`; }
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
    } catch (error) { this.message = `${errorText(error)}. ${t("vs.move.recovery")}`; }
    finally { movingDocuments = false; this.busy = false; this.render(); }
  }
}
