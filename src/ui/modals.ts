import { App, Modal, Notice } from "obsidian";
import type ComposioToolsPlugin from "../main";
import { errorMessage } from "../lib/errors";
import { prettyJson } from "../lib/json";

export class ConnectModal extends Modal {
  plugin: ComposioToolsPlugin;
  private toolkit = "gmail";
  private statusEl: HTMLElement | null = null;

  constructor(app: App, plugin: ComposioToolsPlugin) {
    super(app);
    this.plugin = plugin;
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: "Conectar una app con Composio" });
    contentEl.createEl("p", {
      text: "Escribe el slug del toolkit (por ejemplo gmail, github, slack o notion). Se abrirá el Connect Link de Composio.",
    });

    let input: HTMLInputElement | null = null;
    const status = contentEl.createEl("p", { cls: "composio-hint" });
    this.statusEl = status;

    const row = contentEl.createDiv({ cls: "composio-actions" });
    const field = row.createEl("input", {
      type: "text",
      placeholder: "gmail",
      value: this.toolkit,
    });
    input = field;
    const button = row.createEl("button", { text: "Conectar", cls: "mod-cta" });
    button.onclick = () => {
      this.toolkit = (input?.value || "").trim().toLowerCase();
      if (!this.toolkit) {
        status.setText("Escribe el slug de una app.");
        return;
      }
      void this.connect();
    };
  }

  private async connect(): Promise<void> {
    if (!this.statusEl) return;
    this.statusEl.removeClass("composio-block-error");
    this.statusEl.setText("Abriendo el enlace de autorización…");
    try {
      const accountId = await this.plugin.startToolkitConnection(this.toolkit);
      this.statusEl.setText("Esperando autorización en el navegador…");
      const result = await this.plugin.waitForConnection(accountId);
      if (result === "ACTIVE") {
        await this.plugin.includeToolkit(this.toolkit);
        await this.plugin.refreshTools(true);
        this.statusEl.setText("Conexión completada.");
        new Notice(`Composio: ${this.toolkit} conectada.`);
        this.close();
        return;
      }
      this.statusEl.setText(`La conexión terminó en estado ${result}.`);
    } catch (error) {
      this.statusEl.addClass("composio-block-error");
      this.statusEl.setText(errorMessage(error));
    }
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

export class ConfirmHostModal extends Modal {
  private confirmed = false;

  constructor(
    app: App,
    private host: string,
    private baseUrl: string,
    private onConfirm: () => void,
    private onCancel: () => void = () => {},
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: "URL base fuera de Composio" });
    contentEl.createEl("p", {
      text: `La API key se enviará a «${this.host}». Úsala solo con un proxy o una instancia propia de confianza.`,
    });
    contentEl.createEl("pre", { text: this.baseUrl, cls: "composio-block-result" });
    const actions = contentEl.createDiv({ cls: "composio-actions" });
    const cancel = actions.createEl("button", { text: "Cancelar" });
    cancel.onclick = () => this.close();
    const confirm = actions.createEl("button", {
      text: "Usar esta URL",
      cls: "mod-warning",
    });
    confirm.onclick = () => {
      this.confirmed = true;
      this.close();
      this.onConfirm();
    };
  }

  onClose(): void {
    this.contentEl.empty();
    if (!this.confirmed) this.onCancel();
  }
}

export class ConfirmActionModal extends Modal {
  private title: string;
  private args: Record<string, unknown>;
  private onConfirm: () => void;

  constructor(
    app: App,
    title: string,
    args: Record<string, unknown>,
    onConfirm: () => void,
    private account?: string,
  ) {
    super(app);
    this.title = title;
    this.args = args;
    this.onConfirm = onConfirm;
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: `Ejecutar ${this.title}?` });
    contentEl.createEl("p", {
      text: "Revisa los argumentos antes de ejecutar la acción.",
      cls: "composio-hint",
    });
    if (this.account) contentEl.createEl("p", { text: `Cuenta: ${this.account}` });
    contentEl.createEl("pre", {
      text: prettyJson(this.args),
      cls: "composio-block-result",
    });
    const actions = contentEl.createDiv({ cls: "composio-actions" });
    const cancel = actions.createEl("button", { text: "Cancelar" });
    cancel.onclick = () => this.close();
    const confirm = actions.createEl("button", {
      text: "Ejecutar",
      cls: "mod-cta",
    });
    confirm.onclick = () => {
      this.close();
      this.onConfirm();
    };
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
