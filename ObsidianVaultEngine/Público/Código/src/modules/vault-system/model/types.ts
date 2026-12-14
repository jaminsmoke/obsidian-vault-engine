/** Presencia de git en la raíz del Project Vault. */
export type GitPresence = "none" | "local" | "remote";

/**
 * Estado de trackeo de una zona (P276):
 * - `untracked` — sin `.git`, nada se guarda en git.
 * - `local` — git solo en esta máquina.
 * - `remote` — git con repositorio remoto (solo Público).
 */
export type ZoneTracking = "untracked" | "local" | "remote";

/** Cómo se publica el lado público según git. */
export type PublicPublication = "hidden" | "local" | "cloud";

/** Zona de visibilidad de una subbóveda. */
export type VaultZone = "private" | "public";

/** Tipo de contenido de una subbóveda (Work vault aparcado). */
export type VaultType = "documental" | "codigo" | "logica";

/** Acceso del Logical privado sobre lo público. */
export type PublicAccess = "deny" | "allow";

/** Tipo de regla personalizada del catálogo cerrado (P206; lint/enlaces en P208; markdown en P214). */
export type UserRuleKind = "maxLinesPerFile" | "lintClean" | "linkCheck" | "markdownClean";

/** Parámetros de una regla personalizada; cada tipo usa las suyas. */
export type UserRuleParams = {
  maxLines?: number;
  /** Nombre del script de lint en el `package.json` del ámbito (nunca un comando). */
  script?: string;
  maxWarnings?: number;
  maxConsecutiveBlanks?: number;
};

/**
 * Instancia de regla personalizada en un ámbito (definición u override).
 * Sin `enabled`/`params` en un nivel inferior = se hereda del superior.
 */
export type ScopeUserRule = {
  id: string;
  kind: UserRuleKind;
  name?: string;
  enabled?: boolean;
  params?: UserRuleParams;
  /** Bloquea la regla para niveles inferiores (P210); solo este nivel la desbloquea. */
  locked?: boolean;
};

/**
 * Reglas opcionales (editables / en cascada).
 * El protocolo fijo vive en código; esto solo guarda overrides del usuario.
 */
export type OptionalVaultRules = {
  /** Título visible opcional a nivel zona (project/subvault ya tienen `title`). */
  title?: string;
  /** Default de publicAccess para hijos (solo tiene efecto en Lógica privada). */
  publicAccess?: PublicAccess;
  /** Reglas personalizadas definidas u override en este ámbito (P206). */
  customRules?: ScopeUserRule[];
};

export type ProjectVaultProtocol = {
  vaultSystemVersion: number;
  kind: "project-vault";
  id: string;
  title: string;
  /**
   * Carpeta real del proyecto dentro del vault (P273). Sin `root`, el proyecto
   * ocupa la raíz del vault. El protocolo se queda siempre en la raíz.
   */
  root?: string;
  zones: {
    private: string;
    public: string;
  };
  /** Opcionales del Project Vault (además de `title`). */
  rules?: OptionalVaultRules;
  /** Opcionales por zona (Privado / Público). */
  zoneRules?: {
    private?: OptionalVaultRules;
    public?: OptionalVaultRules;
  };
};

export type SubVaultProtocol = {
  vaultSystemVersion: number;
  kind: "subvault";
  type: VaultType;
  zone: VaultZone;
  title: string;
  /** Solo aplica a subbóvedas `logica` en zona `private`. */
  publicAccess?: PublicAccess;
  /** Opcionales extra del baut (reservado; title/publicAccess siguen en campos tipados). */
  rules?: OptionalVaultRules;
};

/** Problema de contención entre una subbóveda y su zona. */
/** Rol de una carpeta en el árbol Vault System (explorer, panel y capas de reglas). */
export type VaultTreeRole = "project" | "zone" | "subvault";

export type ContainmentIssue = {
  code:
    | "public_under_private"
    | "zone_mismatch"
    | "path_outside_zone"
    | "zones_fixed"
    | "private_remote";
  path: string;
  /** Zona declarada por el protocolo (solo `zone_mismatch`). */
  zone?: VaultZone;
};

export type SubVaultRef = {
  path: string;
  protocol: SubVaultProtocol;
};

export type ProjectVaultSnapshot = {
  root: string;
  protocol: ProjectVaultProtocol;
  git: GitPresence;
  publication: PublicPublication;
  /** Estado de trackeo de cada zona (P276); Privado nunca llega a `remote`. */
  tracking: Record<VaultZone, ZoneTracking>;
  subvaults: SubVaultRef[];
  visible: SubVaultRef[];
  /** Problemas de contención detectados al descubrir; vacío si todo encaja. */
  issues: ContainmentIssue[];
};
