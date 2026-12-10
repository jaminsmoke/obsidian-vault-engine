import { requestUrl } from "obsidian";
import { t } from "../../../core/i18n";
import { explainComposioError, httpStatus } from "../../../core/runtime/errors";
import {
  executionPolicy,
  isToolkitAllowed,
  policyFingerprint,
  type ExecutionPolicy,
} from "./execution/execution-policy";
import type { ExecutionLog, ExecutionOrigin } from "./execution/execution-log";
import { validateBaseUrl } from "./settings/settings";
import { connectionKey, toolCatalogFilter, toolCatalogKey } from "./tools/catalog-key";

/** Sube cuando cambia la forma de crear la sesión y hay que renovarla. */
export const SESSION_VERSION = 4;

/** Conexiones usa una sesión sin límites; ejecución, la sesión con política. */
export type SessionKind = "connections" | "execution";

export interface ComposioSettings {
  baseUrl: string;
  orgApiKey: string;
  projectApiKey: string;
  /** Legado: texto cifrado con safeStorage; se migra a SecretStorage y se borra. */
  orgApiKeyEncrypted: string;
  projectApiKeyEncrypted: string;
  /** Nombre del secreto en `app.secretStorage` (no el valor). */
  orgApiKeySecretId: string;
  projectApiKeySecretId: string;
  /** Sube al cambiar de clave; alimenta `accountScope` sin guardar secretos. */
  keyRevision: number;
  projectId: string;
  projectName: string;
  userId: string;
  toolkits: string;
  sessionId: string;
  executionSessionId: string;
  executionPolicyHash: string;
  sessionVersion: number;
  allowWriteActions: boolean;
  blockCacheTtl: number;
  /**
   * Si está activo, los bloques de lectura fuera de `carpetasConfiables`
   * no llaman a Composio hasta pulsar «Cargar».
   */
  modoSeguro: boolean;
  /** Rutas de carpeta (desde la raíz del vault) donde sí se autoejecuta. */
  carpetasConfiables: string[];
  /** Permite que un bloque de escritura use `confirm: false`. */
  permitirConfirmFalse: boolean;
  /** Hosts https/http autorizados para `format: image` con modo seguro. */
  dominiosImagenPermitidos: string[];
  /**
   * Si está activo (y hay Project API key), se usa la raíz `Workspaces/`
   * y se puede crear family/workspace. Al desactivar no se borra la carpeta.
   */
  workspacesEnabled: boolean;
  /**
   * Legado: grupos plegados de Ajustes pre-P126. Se sigue cargando para no
   * romper data.json; la UI navega por páginas (`settingsSection`).
   */
  gruposPlegados: Record<string, boolean>;
  /**
   * Sección activa de Ajustes (P126). Ids: general, status, connection, catalog,
   * security, workspaces, integrations, advanced, tools.
   */
  settingsSection: string;
  /**
   * Idioma del plugin: seguir Obsidian, o forzar español / inglés (P134).
   */
  localeMode: "obsidian" | "es" | "en";
  /** El asistente de primera vez se completó. */
  onboardingDone: boolean;
  /** El usuario saltó el asistente; no se vuelve a abrir solo. */
  onboardingSkipped: boolean;
  /** Ya se mostró el consentimiento de plugins recomendados. */
  pluginsPrompted: boolean;
  /** Plugins recomendados que el usuario rechazó explícitamente. */
  pluginsSkipped: string[];
  /** Opt-in por integración; sin `true`, no se usa el plugin aunque esté habilitado. */
  integrations: Record<string, boolean>;
  /** Instalación asistida con la API interna de Obsidian (experimental). */
  assistedInstall: boolean;
  /** Muestra la pestaña del inspector al abrir un workflow (por defecto, sí). */
  inspectorOnOpen?: boolean;
  /**
   * El usuario omitió la oferta de inicializar Project Vault en una carpeta
   * vacía (P136). El comando manual sigue disponible.
   */
  projectVaultInitSkipped: boolean;
}

/**
 * Sobre de `POST …/tool_router/session/{id}/execute` (API v3.1).
 * Composio tipifica el resultado de la llamada con `result_type`, no el
 * contenido de `data` (JSON de la tool: objeto con claves libres).
 */
export type ComposioResultType = "completed" | "failed" | "blocked";

export interface ComposioExecutionResult {
  /** Payload de la tool; en completed/failed es un objeto (claves libres). */
  data?: unknown;
  error?: string | null;
  result_type?: ComposioResultType;
  resultType?: ComposioResultType;
  log_id?: string;
  logId?: string;
  /** Presente en respuestas `blocked` (mensaje del hook). */
  message?: string;
  /** Motivo estructurado cuando `result_type` es `blocked`. */
  reason?: unknown;
}

export interface JsonSchemaProperty {
  type?: string;
  description?: string;
  enum?: unknown[];
  default?: unknown;
  items?: unknown;
}

export interface JsonSchema {
  type?: string;
  properties?: Record<string, JsonSchemaProperty>;
  required?: string[];
}

export interface ComposioTool {
  slug: string;
  name: string;
  description: string;
  toolkit?: { slug: string; name: string; logo?: string };
  input_parameters?: JsonSchema;
  tags?: string[];
  no_auth?: boolean;
}

export interface ComposioToolkitStatus {
  slug: string;
  name: string;
  enabled?: boolean;
  is_no_auth?: boolean;
  meta?: { logo?: string; description?: string };
  connection?: {
    is_active?: boolean;
    connected_account?: { id: string; status?: string } | null;
  } | null;
  connected_account?: { id: string; status?: string } | null;
}

export interface ComposioLinkResponse {
  redirect_url: string;
  connected_account_id: string;
}

export interface ComposioAccount {
  id: string;
  status?: string;
  toolkit?: { slug?: string; name?: string };
}

export interface ComposioConnectedAccount extends ComposioAccount {
  alias?: string | null;
  user_id?: string;
  is_disabled?: boolean;
  state?: { val?: { displayName?: string } };
  data?: { displayName?: string; email?: string } & Record<string, unknown>;
}

export class ComposioError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = "ComposioError";
  }
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
};

/** Metadatos de auditoría para el registro en memoria (sin args ni resultados). */
export type ExecuteMeta = {
  origin: ExecutionOrigin;
  notePath?: string;
  /** Alias visible; no pasar el id de cuenta. */
  accountAlias?: string;
};

export class ComposioClient {
  private sessionRequests = new Map<
    SessionKind,
    { scope: string; policy: string; promise: Promise<string> }
  >();
  /** Lo asigna el plugin; solo vive en memoria. */
  executionLog: ExecutionLog | null = null;

  constructor(
    private getSettings: () => ComposioSettings,
    private save: () => Promise<void>,
  ) {}

  private settings(): ComposioSettings {
    return this.getSettings();
  }

  get userId(): string {
    return this.settings().userId.trim() || "obsidian-user";
  }

  get accountScope(): string {
    return connectionKey(this.settings());
  }

  private base(): string {
    const raw = this.settings().baseUrl;
    const check = validateBaseUrl(raw);
    // Un host ajeno ya se confirmó en Ajustes; una URL imposible no llega a la red.
    if (!check.ok && !check.pideConfirmar) {
      throw new ComposioError(t("api.invalidBaseUrl", { reason: check.motivo }));
    }
    return raw.replace(/\/+$/, "");
  }

  private async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const url = `${this.base()}${path}`;
    const headers: Record<string, string> = {
      Accept: "application/json",
      ...(options.headers ?? {}),
    };
    if (options.body !== undefined) headers["Content-Type"] = "application/json";

    let response;
    try {
      response = await requestUrl({
        url,
        method: options.method ?? "GET",
        headers,
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
        throw: false,
      });
    } catch (error) {
      throw new ComposioError(
        t("api.cannotConnect", {
          detail: error instanceof Error ? error.message : String(error),
        }),
      );
    }

    let data: unknown;
    try {
      data = response.json;
    } catch {
      // Some error responses are not JSON.
    }
    if (data === undefined) {
      try {
        data = response.text ? JSON.parse(response.text) : {};
      } catch {
        data = { raw: response.text };
      }
    }

    if (response.status >= 400) {
      const record = data as Record<string, unknown> | undefined;
      const errorRecord = record?.error as Record<string, unknown> | undefined;
      const message =
        (typeof errorRecord?.message === "string" && errorRecord.message) ||
        (typeof record?.message === "string" && record.message) ||
        (typeof record?.raw === "string" && record.raw.slice(0, 240)) ||
        `HTTP ${response.status}`;
      throw new ComposioError(message, response.status);
    }

    return data as T;
  }

  private projectHeaders(): Record<string, string> {
    const key = this.settings().projectApiKey.trim();
    if (!key) throw new ComposioError(t("api.missingKey"));
    return { "x-api-key": key };
  }

  async createSession(force = false, kind: SessionKind = "connections"): Promise<string> {
    const settings = this.settings();
    if (settings.sessionVersion < SESSION_VERSION) {
      settings.sessionId = "";
      settings.executionSessionId = "";
      settings.executionPolicyHash = "";
      settings.sessionVersion = SESSION_VERSION;
    }

    const policy = kind === "execution" ? executionPolicy(settings) : null;
    const fingerprint = policy ? policyFingerprint(policy) : "";
    if (kind === "execution" && settings.executionPolicyHash !== fingerprint) {
      settings.executionSessionId = "";
      settings.executionPolicyHash = fingerprint;
      force = true;
    }

    const stored = kind === "execution" ? settings.executionSessionId : settings.sessionId;
    if (!force && stored) return stored;
    if (!settings.projectApiKey.trim()) {
      throw new ComposioError(t("api.configureKey"));
    }

    // Conexiones se crea sin allowlist para listar todas las apps; la de
    // ejecución lleva la política de toolkits y de escritura.
    const scope = this.accountScope;
    const cached = this.sessionRequests.get(kind);
    if (cached && cached.scope === scope && cached.policy === fingerprint) {
      return cached.promise;
    }
    const promise = this.requestSession(settings, scope, kind, policy);
    this.sessionRequests.set(kind, { scope, policy: fingerprint, promise });
    try {
      return await promise;
    } finally {
      if (this.sessionRequests.get(kind)?.promise === promise) {
        this.sessionRequests.delete(kind);
      }
    }
  }

  private async requestSession(
    settings: ComposioSettings,
    scope: string,
    kind: SessionKind,
    policy: ExecutionPolicy | null,
  ): Promise<string> {
    const body = {
      user_id: this.userId,
      manage_connections: { enable: false },
      multi_account: { enable: true, require_explicit_selection: true },
      ...(policy ?? {}),
    };

    const data = await this.request<{ session_id?: string }>("/tool_router/session", {
      method: "POST",
      headers: this.projectHeaders(),
      body,
    });
    if (!data.session_id) throw new ComposioError(t("api.noSessionId"));
    if (this.accountScope !== scope) throw new ComposioError(t("block.connectionChanged"));
    if (kind === "execution") settings.executionSessionId = data.session_id;
    else settings.sessionId = data.session_id;
    await this.save();
    return data.session_id;
  }

  async listTools(): Promise<ComposioTool[]> {
    const settings = this.settings();
    const key = toolCatalogKey(settings);
    const toolkits = toolCatalogFilter(settings.toolkits);
    const tools: ComposioTool[] = [];
    let cursor: string | undefined;
    // Sin filtro de toolkits el catálogo es enorme; carga la primera página
    // y deja que el usuario acote en Ajustes.
    const maxPages = toolkits.length > 0 ? 20 : 1;
    for (let page = 0; page < maxPages; page += 1) {
      const params = new URLSearchParams({ limit: "1000" });
      if (toolkits.length > 0) params.set("toolkit_slug", toolkits.join(","));
      if (cursor) params.set("cursor", cursor);
      const data = await this.request<{
        items?: ComposioTool[];
        next_cursor?: string | null;
      }>(`/tools?${params.toString()}`, { headers: this.projectHeaders() });
      if (key !== toolCatalogKey(this.settings())) throw new ComposioError(t("block.connectionChanged"));
      tools.push(...(data.items ?? []));
      cursor = data.next_cursor ?? undefined;
      if (!cursor) break;
    }
    return tools;
  }

  async listToolkits(
    search?: string,
    connectedOnly = false,
  ): Promise<ComposioToolkitStatus[]> {
    const sessionId = await this.createSession();
    const items: ComposioToolkitStatus[] = [];
    let cursor: string | undefined;
    // Con búsqueda o solo conectadas el servidor ya acota; sin filtros se recorre el catálogo.
    const maxPages = search?.trim() || connectedOnly ? 5 : 20;
    for (let page = 0; page < maxPages; page += 1) {
      const params = new URLSearchParams({ limit: "50" });
      if (cursor) params.set("cursor", cursor);
      if (search?.trim()) params.set("search", search.trim());
      if (connectedOnly) params.set("is_connected", "true");
      const data = await this.request<{
        items?: ComposioToolkitStatus[];
        next_cursor?: string | null;
      }>(
        `/tool_router/session/${encodeURIComponent(sessionId)}/toolkits?${params.toString()}`,
        { headers: this.projectHeaders() },
      );
      items.push(...(data.items ?? []));
      cursor = data.next_cursor ?? undefined;
      if (!cursor) break;
    }
    return items;
  }

  async getTool(toolSlug: string): Promise<ComposioTool> {
    return this.request<ComposioTool>(`/tools/${encodeURIComponent(toolSlug)}`, {
      headers: this.projectHeaders(),
    });
  }

  async execute(
    toolSlug: string,
    args: Record<string, unknown>,
    account?: string,
    meta: ExecuteMeta = { origin: "panel" },
  ): Promise<ComposioExecutionResult> {
    const policy = executionPolicy(this.settings());
    // Defensa en profundidad: el servidor también rechaza la tool, pero así no
    // sale ninguna petición con un toolkit que Ajustes no permite.
    if (policy.toolkits && !isToolkitAllowed(toolSlug, policy.toolkits.enable)) {
      throw new ComposioError(
        t("api.toolNotAllowed", {
          tool: toolSlug,
          toolkits: policy.toolkits.enable.join(", "),
        }),
      );
    }
    const scope = this.accountScope;
    const sessionId = await this.createSession(false, "execution");
    if (this.accountScope !== scope) throw new ComposioError(t("block.connectionChanged"));
    this.executionLog?.record({
      tool: toolSlug,
      origin: meta.origin,
      accountAlias: meta.accountAlias,
      notePath: meta.notePath,
    });
    try {
      return await this.request<ComposioExecutionResult>(
        `/tool_router/session/${encodeURIComponent(sessionId)}/execute`,
        {
          method: "POST",
          headers: this.projectHeaders(),
          body: { tool_slug: toolSlug, arguments: args, ...(account ? { account } : {}) },
        },
      );
    } catch (error) {
      // Traduce los rechazos de la política de la sesión a un mensaje accionable.
      throw new ComposioError(explainComposioError(error), httpStatus(error));
    }
  }

  async connectToolkit(toolkit: string): Promise<ComposioLinkResponse> {
    const sessionId = await this.createSession();
    return this.request<ComposioLinkResponse>(
      `/tool_router/session/${encodeURIComponent(sessionId)}/link`,
      {
        method: "POST",
        headers: this.projectHeaders(),
        body: { toolkit },
      },
    );
  }

  async getConnectedAccount(id: string): Promise<ComposioAccount> {
    return this.request<ComposioAccount>(
      `/connected_accounts/${encodeURIComponent(id)}`,
      { headers: this.projectHeaders() },
    );
  }

  /**
   * Cuentas conectadas de uno o varios toolkits. Una app puede tener varias
   * (por ejemplo, dos buzones de Gmail), así que el panel cuenta cuentas, no
   * solo toolkits.
   */
  async listConnectedAccounts({ projectWide = false }: { projectWide?: boolean } = {}): Promise<ComposioConnectedAccount[]> {
    const scope = this.accountScope;
    const userId = this.userId;
    const items: ComposioConnectedAccount[] = [];
    let cursor: string | undefined;
    for (let page = 0; page < 10; page += 1) {
      const params = new URLSearchParams({ limit: "100" });
      if (!projectWide) {
        params.append("user_ids", userId);
        params.append("statuses", "ACTIVE");
      }
      if (cursor) params.set("cursor", cursor);
      const data = await this.request<{
        items?: ComposioConnectedAccount[];
        next_cursor?: string | null;
      }>(`/connected_accounts?${params.toString()}`, {
        headers: this.projectHeaders(),
      });
      if (this.accountScope !== scope) throw new ComposioError(t("block.connectionChanged"));
      items.push(...(data.items ?? []).filter((account) => projectWide || (
        account.user_id === userId && account.status === "ACTIVE" && !account.is_disabled
      )));
      cursor = data.next_cursor ?? undefined;
      if (!cursor) break;
    }
    return items;
  }

  async validateProjectKey(): Promise<number> {
    await this.createSession(true);
    const data = await this.request<{ total_items?: number }>("/tools?limit=1", {
      headers: this.projectHeaders(),
    });
    return data.total_items ?? 0;
  }

  resetSession(): void {
    const settings = this.settings();
    settings.sessionId = "";
    settings.executionSessionId = "";
    settings.executionPolicyHash = "";
  }
}
