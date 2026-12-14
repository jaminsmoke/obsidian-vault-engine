/** Decisión sobre la higiene del explorador en `configDir/app.json` (P191). */
export type ProjectVaultHygieneConsent = "ask" | "granted" | "denied";

/** Alcance efectivo inferido de la clave de proyecto al validarla (P215). */
export type ApiKeyScope = "readonly" | "session" | "execute";

/** Ajustes persistidos del plugin (producto + integración Composio). */
export interface VaultEngineSettings {
  baseUrl: string;
  projectApiKey: string;
  /** Legado: texto cifrado con safeStorage; se migra a SecretStorage y se borra. */
  projectApiKeyEncrypted: string;
  /** Nombre del secreto en `app.secretStorage` (no el valor). */
  projectApiKeySecretId: string;
  /** Alcance inferido al validar la clave (P215); sin sondear, undefined. */
  projectApiKeyScope?: ApiKeyScope;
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
  /** Escritura nativa del Vault en workflows. Independiente de Composio (P265). */
  allowVaultWrite?: boolean;
  /** Permiso del nodo HTTP (P277), desactivado por defecto. */
  allowHttp?: boolean;
  /** Permiso de las peticiones HTTP que modifican (P277). */
  allowHttpWrite?: boolean;
  /** Permiso del nodo MCP (P278). */
  allowMcp?: boolean;
  /** Servidores MCP: `nombre=url`, separados por comas (P278). */
  mcpServers?: string;
  /** Tokens de los servidores MCP: `nombre=token` (P278). */
  mcpTokens?: string;
  /**
   * Alias de cuenta de Composio → id de cuenta conectada (P264).
   * Nunca el secreto: el `.workflow` solo guarda el alias.
   */
  composioAccountAliases?: Record<string, string>;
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
   * Legado: grupos plegados de Ajustes pre-P126. Se sigue cargando para no
   * romper data.json; la UI navega por páginas (`settingsSection`).
   */
  gruposPlegados: Record<string, boolean>;
  /**
   * Sección activa de Ajustes (P126). Ids: general, status, connection, catalog,
   * security, integrations, advanced, tools.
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
  /** Muestra la pestaña Details al abrir un workflow (por defecto, sí). */
  detailsOnOpen?: boolean;
  /**
   * El usuario omitió la oferta de inicializar Project Vault en una carpeta
   * vacía (P136). El comando manual sigue disponible.
   */
  projectVaultInitSkipped: boolean;
  /** Permiso para que la higiene del Project Vault edite `configDir/app.json`. */
  projectVaultHygieneConsent: ProjectVaultHygieneConsent;
  /** Diario de movimientos de documentos pendientes de deshacer. */
  documentMoveJournal?: {
    source: string;
    destination: string;
    hash: string;
    /** Hash del Markdown sin destinos de enlace (P193). */
    linkHash?: string;
    pending: boolean;
  }[];
}

export const DEFAULT_SETTINGS: VaultEngineSettings = {
  baseUrl: "https://backend.composio.dev/api/v3.1",
  projectApiKey: "",
  projectApiKeyEncrypted: "",
  projectApiKeySecretId: "",
  keyRevision: 0,
  projectId: "",
  projectName: "",
  userId: "obsidian-user",
  toolkits: "",
  sessionId: "",
  executionSessionId: "",
  executionPolicyHash: "",
  sessionVersion: 1,
  allowWriteActions: false,
  allowHttp: false,
  allowHttpWrite: false,
  allowMcp: false,
  mcpServers: "",
  mcpTokens: "",
  blockCacheTtl: 60,
  modoSeguro: false,
  carpetasConfiables: [],
  permitirConfirmFalse: false,
  dominiosImagenPermitidos: [],
  /** Legado pre-P126; la navegación usa `settingsSection`. */
  gruposPlegados: {},
  settingsSection: "integrations",
  localeMode: "obsidian",
  onboardingDone: false,
  onboardingSkipped: false,
  pluginsPrompted: false,
  pluginsSkipped: [],
  integrations: {},
  assistedInstall: true,
  detailsOnOpen: true,
  projectVaultInitSkipped: false,
  projectVaultHygieneConsent: "ask",
};
