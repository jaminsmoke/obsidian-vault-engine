import { MarkdownView, Modal, Notice, Setting } from "obsidian";
import type ComposioToolsPlugin from "../main";
import { t } from "../core/i18n";
import { errorMessage } from "../core/runtime/errors";
import { checkKeyShape } from "../core/security/keys/key-shape";
import {
  SCOPED_KEY_DASHBOARD_URL,
  SCOPED_KEY_DOCS_URL,
  scopedKeySettingsHint,
} from "../core/security/keys/scoped-key";

const EXAMPLE_BLOCK = `\`\`\`composio
type: fields
tool: GITHUB_GET_A_REPOSITORY
props:
  - path: full_name
    label: Repository
  - path: stargazers_count
    label: Stars
    format: number
args:
  owner: obsidianmd
  repo: obsidian-releases
\`\`\``;

type Step = 0 | 1 | 2 | 3;

/** Asistente de primera vez: clave → prueba → app → bloque de ejemplo. */
export class OnboardingModal extends Modal {
  private step: Step = 0;
  private statusEl: HTMLElement | null = null;
  private keyValue = "";

  constructor(
    private plugin: ComposioToolsPlugin,
  ) {
    super(plugin.app);
  }

  onOpen(): void {
    this.modalEl.addClass("composio-onboarding-modal");
    this.render();
  }

  onClose(): void {
    this.contentEl.empty();
  }

  private render(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: t("onboarding.title") });
    contentEl.createEl("p", {
      cls: "composio-hint",
      text: t("onboarding.stepOf", { step: this.step + 1, total: 4 }),
    });
    this.statusEl = contentEl.createEl("p", { cls: "composio-hint" });

    switch (this.step) {
      case 0:
        this.renderCreateKey();
        break;
      case 1:
        this.renderPasteKey();
        break;
      case 2:
        this.renderConnectApp();
        break;
      case 3:
        this.renderInsertBlock();
        break;
      default: {
        const _exhaustive: never = this.step;
        return _exhaustive;
      }
    }

    const footer = contentEl.createDiv({ cls: "composio-actions composio-onboarding-footer" });
    const skip = footer.createEl("button", { text: t("onboarding.skip") });
    skip.onclick = () => void this.skip();
    if (this.step > 0) {
      const back = footer.createEl("button", { text: t("onboarding.back") });
      back.onclick = () => {
        this.step = (this.step - 1) as Step;
        this.render();
      };
    }
  }

  private renderCreateKey(): void {
    const { contentEl } = this;
    contentEl.createEl("p", { text: t("onboarding.createBody") });
    contentEl.createEl("p", {
      cls: "composio-hint",
      text: scopedKeySettingsHint(),
    });
    const actions = contentEl.createDiv({ cls: "composio-actions" });
    const openDash = actions.createEl("button", {
      text: t("onboarding.openDashboard"),
      cls: "mod-cta",
    });
    openDash.onclick = () => window.open(SCOPED_KEY_DASHBOARD_URL, "_blank");
    const openDocs = actions.createEl("button", { text: t("onboarding.openDocs") });
    openDocs.onclick = () => window.open(SCOPED_KEY_DOCS_URL, "_blank");
    const next = actions.createEl("button", { text: t("onboarding.next") });
    next.onclick = () => {
      this.step = 1;
      this.render();
    };
  }

  private renderPasteKey(): void {
    const { contentEl } = this;
    contentEl.createEl("p", { text: t("onboarding.pasteBody") });

    new Setting(contentEl)
      .setName(t("settings.projectKeyName"))
      .addText((text) => {
        text.inputEl.type = "password";
        text.inputEl.autocomplete = "off";
        text.inputEl.addClass("composio-secret-input");
        text.setPlaceholder(t("settings.keyPlaceholder"));
        text.onChange((value) => {
          this.keyValue = value;
        });
      });

    new Setting(contentEl)
      .setName(t("settings.userIdName"))
      .setDesc(t("onboarding.userIdHint"))
      .addText((text) => {
        text.setValue(this.plugin.settings.userId);
        text.onChange((value) => {
          this.plugin.settings.userId = value.trim() || "obsidian-user";
        });
      });

    const actions = contentEl.createDiv({ cls: "composio-actions" });
    const save = actions.createEl("button", {
      text: t("onboarding.saveAndTest"),
      cls: "mod-cta",
    });
    save.onclick = () => void this.saveAndTest(save);
  }

  private async saveAndTest(button: HTMLButtonElement): Promise<void> {
    if (!this.statusEl) return;
    const value = this.keyValue.trim();
    const shape = checkKeyShape(value, "project");
    if (!shape.ok) {
      this.statusEl.addClass("composio-block-error");
      this.statusEl.setText(shape.motivo ?? t("settings.keyInvalid"));
      return;
    }
    button.disabled = true;
    this.statusEl.removeClass("composio-block-error");
    this.statusEl.setText(t("settings.testing"));
    try {
      const ok = await this.plugin.setProjectApiKey(value);
      if (!ok) {
        this.statusEl.addClass("composio-block-error");
        this.statusEl.setText(t("settings.keyInvalid"));
        return;
      }
      await this.plugin.saveSettings();
      const count = await this.plugin.client.validateProjectKey();
      this.statusEl.setText(t("settings.testOk", { count }));
      new Notice(t("settings.keyValid"));
      this.step = 2;
      this.render();
    } catch (error) {
      this.statusEl.addClass("composio-block-error");
      this.statusEl.setText(errorMessage(error));
    } finally {
      button.disabled = false;
    }
  }

  private renderConnectApp(): void {
    const { contentEl } = this;
    contentEl.createEl("p", { text: t("onboarding.connectBody") });
    let toolkit = "github";
    new Setting(contentEl)
      .setName(t("onboarding.toolkitName"))
      .addText((text) => {
        text.setValue(toolkit);
        text.onChange((value) => {
          toolkit = value.trim().toLowerCase() || "github";
        });
      });

    const actions = contentEl.createDiv({ cls: "composio-actions" });
    const connect = actions.createEl("button", {
      text: t("onboarding.connect"),
      cls: "mod-cta",
    });
    connect.onclick = () => void this.connectToolkit(toolkit, connect);
    const skipApp = actions.createEl("button", { text: t("onboarding.skipApp") });
    skipApp.onclick = () => {
      this.step = 3;
      this.render();
    };
  }

  private async connectToolkit(toolkit: string, button: HTMLButtonElement): Promise<void> {
    if (!this.statusEl) return;
    if (!toolkit) {
      this.statusEl.addClass("composio-block-error");
      this.statusEl.setText(t("modal.connect.needSlug"));
      return;
    }
    button.disabled = true;
    this.statusEl.removeClass("composio-block-error");
    this.statusEl.setText(t("modal.connect.opening"));
    try {
      const accountId = await this.plugin.startToolkitConnection(toolkit);
      this.statusEl.setText(t("modal.connect.waiting"));
      const result = await this.plugin.waitForConnection(accountId);
      if (result === "ACTIVE") {
        await this.plugin.includeToolkit(toolkit);
        await this.plugin.refreshTools(true);
        new Notice(t("modal.connect.notice", { toolkit }));
        this.step = 3;
        this.render();
        return;
      }
      this.statusEl.addClass("composio-block-error");
      this.statusEl.setText(t("modal.connect.ended", { status: result }));
    } catch (error) {
      this.statusEl.addClass("composio-block-error");
      this.statusEl.setText(errorMessage(error));
    } finally {
      button.disabled = false;
    }
  }

  private renderInsertBlock(): void {
    const { contentEl } = this;
    contentEl.createEl("p", { text: t("onboarding.insertBody") });
    contentEl.createEl("pre", { text: EXAMPLE_BLOCK, cls: "composio-block-result" });
    const actions = contentEl.createDiv({ cls: "composio-actions" });
    const insert = actions.createEl("button", {
      text: t("onboarding.insert"),
      cls: "mod-cta",
    });
    insert.onclick = () => void this.insertExample();
    const finish = actions.createEl("button", { text: t("onboarding.finish") });
    finish.onclick = () => void this.complete();
  }

  private async insertExample(): Promise<void> {
    const view =
      this.app.workspace.getActiveViewOfType(MarkdownView) ??
      this.app.workspace.getMostRecentLeaf()?.view;
    if (!(view instanceof MarkdownView) || !view.file || view.getMode() !== "source") {
      new Notice(t("detail.openNoteForBlock"));
      return;
    }
    const editor = view.editor;
    const from = editor.getCursor("from");
    const to = editor.getCursor("to");
    const before = from.ch > 0 ? "\n" : "";
    const after = to.ch < editor.getLine(to.line).length ? "\n" : "";
    editor.transaction({
      changes: [{ from, to, text: before + EXAMPLE_BLOCK + after }],
    });
    new Notice(t("detail.blockInserted", { type: "fields" }));
    await this.complete();
  }

  private async skip(): Promise<void> {
    this.plugin.settings.onboardingSkipped = true;
    await this.plugin.saveSettings();
    this.close();
    this.plugin.promptRecommendedPlugins();
  }

  private async complete(): Promise<void> {
    this.plugin.settings.onboardingDone = true;
    this.plugin.settings.onboardingSkipped = false;
    await this.plugin.saveSettings();
    new Notice(t("onboarding.done"));
    this.close();
    this.plugin.promptRecommendedPlugins();
  }
}
