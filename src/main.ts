import { Notice, Plugin, WorkspaceLeaf } from "obsidian";
import { ComposioClient } from "./api/composio";
import type {
  ComposioExecutionResult,
  ComposioSettings,
  ComposioTool,
  ComposioToolkitStatus,
} from "./api/composio";
import { ComposioBlock } from "./blocks/renderer";
import { ConnectModal } from "./ui/modals";
import { errorMessage } from "./lib/errors";
import { decryptSecret, encryptSecret } from "./lib/secure";
import { ComposioView, VIEW_TYPE } from "./ui/panel";
import { ComposioSettingTab } from "./ui/settings";

const DEFAULT_SETTINGS: ComposioSettings = {
  baseUrl: "https://backend.composio.dev/api/v3.1",
  orgApiKey: "",
  projectApiKey: "",
  orgApiKeyEncrypted: "",
  projectApiKeyEncrypted: "",
  projectId: "",
  projectName: "",
  userId: "obsidian-user",
  toolkits: "",
  sessionId: "",
  sessionVersion: 1,
  allowWriteActions: false,
  blockCacheTtl: 60,
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export default class ComposioToolsPlugin extends Plugin {
  settings: ComposioSettings;
  client: ComposioClient;
  tools: ComposioTool[] = [];
  toolsLoaded = false;
  toolkits: ComposioToolkitStatus[] = [];
  toolkitsLoaded = false;
  private toolkitsAt = 0;
  private toolkitsPromise: Promise<ComposioToolkitStatus[]> | null = null;
  private static readonly TOOLKITS_TTL_MS = 10 * 60 * 1000;
  private blockCache = new Map<
    string,
    { result: ComposioExecutionResult; at: number }
  >();
  private blockValues = new Map<string, string>();

  async onload(): Promise<void> {
    await this.loadSettings();
    this.client = new ComposioClient(
      () => this.settings,
      () => this.saveSettings(),
    );

    this.registerView(VIEW_TYPE, (leaf) => new ComposioView(leaf, this));
    this.addSettingTab(new ComposioSettingTab(this.app, this));

    this.registerMarkdownCodeBlockProcessor("composio", (source, el, ctx) => {
      const child = new ComposioBlock(el, this, ctx, source);
      ctx.addChild(child);
    });

    this.addRibbonIcon("puzzle", "Composio Tools", () => {
      void this.activateView();
    });

    const status = this.addStatusBarItem();
    status.setText("Composio");
    status.addClass("mod-clickable");
    status.onClickEvent(() => {
      void this.activateView();
    });

    this.addCommand({
      id: "open-panel",
      name: "Abrir panel de Composio",
      callback: () => {
        void this.activateView();
      },
    });

    this.addCommand({
      id: "refresh-tools",
      name: "Refrescar herramientas de Composio",
      callback: () => {
        void this.refreshTools(true).catch((error) => {
          new Notice(`Composio: ${errorMessage(error)}`);
        });
      },
    });

    this.addCommand({
      id: "connect-toolkit",
      name: "Conectar una app con Composio",
      callback: () => new ConnectModal(this.app, this).open(),
    });

    this.addCommand({
      id: "open-settings",
      name: "Abrir ajustes de Composio",
      callback: () => this.openSettings(),
    });

    this.app.workspace.onLayoutReady(() => {
      if (!this.settings.projectApiKey) {
        new Notice("Composio Tools: configura tu Project API key en Ajustes.", 6000);
      }
    });

  }

  async activateView(): Promise<void> {
    let leaf: WorkspaceLeaf | undefined = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf) {
      const right = this.app.workspace.getRightLeaf(false);
      if (!right) return;
      leaf = right;
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    await this.app.workspace.revealLeaf(leaf);
  }

  async refreshTools(force = false): Promise<ComposioTool[]> {
    if (force) {
      this.settings.sessionId = "";
      this.invalidateToolkits();
    }
    this.tools = await this.client.listTools();
    this.toolsLoaded = true;
    await this.saveSettings();
    new Notice(`Composio: ${this.tools.length} herramientas disponibles.`);
    return this.tools;
  }

  /**
   * Catálogo de apps del proyecto, cacheado en el plugin: sobrevive al cierre
   * del panel para que Conexiones se pinte al instante al volver a abrirlo.
   */
  async loadToolkits(force = false): Promise<ComposioToolkitStatus[]> {
    const fresh =
      this.toolkitsLoaded && Date.now() - this.toolkitsAt < ComposioToolsPlugin.TOOLKITS_TTL_MS;
    if (!force && fresh) return this.toolkits;
    if (this.toolkitsPromise) return this.toolkitsPromise;

    this.toolkitsPromise = this.client
      .listToolkits()
      .then((items) => {
        this.toolkits = items;
        this.toolkitsLoaded = true;
        this.toolkitsAt = Date.now();
        return items;
      })
      .finally(() => {
        this.toolkitsPromise = null;
      });
    return this.toolkitsPromise;
  }

  /** Búsqueda en el catálogo completo, más allá de las apps ya cargadas. */
  async searchToolkits(query: string): Promise<ComposioToolkitStatus[]> {
    return this.client.listToolkits(query);
  }

  invalidateToolkits(): void {
    this.toolkitsLoaded = false;
    this.toolkitsAt = 0;
  }

  async startToolkitConnection(toolkit: string): Promise<string> {
    const link = await this.client.connectToolkit(toolkit);
    window.open(link.redirect_url, "_blank");
    return link.connected_account_id;
  }

  async waitForConnection(accountId: string, timeoutMs = 90000): Promise<string> {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      await sleep(2000);
      try {
        const account = await this.client.getConnectedAccount(accountId);
        if (account.status === "ACTIVE") return "ACTIVE";
        if (["FAILED", "EXPIRED", "INACTIVE", "REVOKED"].includes(account.status ?? "")) {
          return account.status ?? "UNKNOWN";
        }
      } catch {
        // Sigue esperando mientras la cuenta se crea.
      }
    }
    return "PENDING";
  }

  openSettings(): void {
    const setting = (this.app as unknown as {
      setting?: { open(): void; openTabById(id: string): void };
    }).setting;
    if (setting) {
      setting.open();
      setting.openTabById(this.manifest.id);
    } else {
      new Notice("Abre Ajustes → Plugins de la comunidad → Composio Tools.");
    }
  }

  async loadSettings(): Promise<void> {
    const data = (await this.loadData()) as Partial<ComposioSettings> | null;
    this.settings = Object.assign({}, DEFAULT_SETTINGS, data ?? {});
    // Las sesiones anteriores se crearon con un allowlist de toolkits; se
    // renuevan una vez para que Conexiones muestre todas las apps.
    this.settings.sessionVersion =
      typeof data?.sessionVersion === "number" ? data.sessionVersion : 1;
    const projectKey = data?.projectApiKey?.trim() ?? "";
    const orgKey = data?.orgApiKey?.trim() ?? "";
    this.settings.projectApiKey = "";
    this.settings.orgApiKey = "";

    if (data?.projectApiKeyEncrypted) {
      const decrypted = decryptSecret(data.projectApiKeyEncrypted);
      if (decrypted) this.settings.projectApiKey = decrypted;
      else new Notice("Composio: no se pudo descifrar la Project API key.");
    } else if (projectKey) {
      const encrypted = encryptSecret(projectKey);
      if (encrypted) {
        this.settings.projectApiKey = projectKey;
        this.settings.projectApiKeyEncrypted = encrypted;
        await this.saveSettings();
      } else {
        this.settings.projectApiKey = projectKey;
        new Notice("Composio: no se pudo cifrar la Project API key; no se guardará en claro.");
      }
    }

    if (data?.orgApiKeyEncrypted) {
      const decrypted = decryptSecret(data.orgApiKeyEncrypted);
      if (decrypted) this.settings.orgApiKey = decrypted;
      else new Notice("Composio: no se pudo descifrar la Organization API key.");
    } else if (orgKey) {
      const encrypted = encryptSecret(orgKey);
      if (encrypted) {
        this.settings.orgApiKey = orgKey;
        this.settings.orgApiKeyEncrypted = encrypted;
        await this.saveSettings();
      } else {
        this.settings.orgApiKey = orgKey;
      }
    }
  }

  async saveSettings(): Promise<void> {
    const persisted = {
      ...this.settings,
      projectApiKey: "",
      orgApiKey: "",
    };
    await this.saveData(persisted);
  }

  async setProjectApiKey(value: string): Promise<boolean> {
    const trimmed = value.trim();
    if (!trimmed) {
      this.settings.projectApiKey = "";
      this.settings.projectApiKeyEncrypted = "";
      this.settings.sessionId = "";
      this.invalidateToolkits();
      await this.saveSettings();
      return true;
    }
    const encrypted = encryptSecret(trimmed);
    if (!encrypted) {
      new Notice(
        "Composio: no se pudo cifrar la Project API key. Revisa el almacén seguro del sistema.",
      );
      return false;
    }
    this.settings.projectApiKey = trimmed;
    this.settings.projectApiKeyEncrypted = encrypted;
    this.settings.sessionId = "";
    this.invalidateToolkits();
    await this.saveSettings();
    return true;
  }

  async setOrgApiKey(value: string): Promise<boolean> {
    const trimmed = value.trim();
    if (!trimmed) {
      this.settings.orgApiKey = "";
      this.settings.orgApiKeyEncrypted = "";
      await this.saveSettings();
      return true;
    }
    const encrypted = encryptSecret(trimmed);
    if (!encrypted) {
      new Notice(
        "Composio: no se pudo cifrar la Organization API key. Revisa el almacén seguro del sistema.",
      );
      return false;
    }
    this.settings.orgApiKey = trimmed;
    this.settings.orgApiKeyEncrypted = encrypted;
    await this.saveSettings();
    return true;
  }

  getCachedBlock(
    key: string,
    ttlSeconds?: number,
  ): { result: ComposioExecutionResult; at: number } | null {
    const entry = this.blockCache.get(key);
    if (!entry) return null;
    const ttl = ttlSeconds ?? this.settings.blockCacheTtl;
    if (ttl > 0 && Date.now() - entry.at > ttl * 1000) return null;
    return entry;
  }

  setCachedBlock(key: string, result: ComposioExecutionResult): void {
    this.blockCache.set(key, { result, at: Date.now() });
  }

  clearBlockCache(): void {
    this.blockCache.clear();
    this.blockValues.clear();
  }

  getBlockValue(key: string): string | undefined {
    return this.blockValues.get(key);
  }

  setBlockValue(key: string, value: string): void {
    this.blockValues.set(key, value);
  }
}
