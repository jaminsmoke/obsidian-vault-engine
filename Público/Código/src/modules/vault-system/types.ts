/** Presencia de git en la raíz del Project Vault. */
export type GitPresence = "none" | "local" | "remote";

/** Cómo se publica el lado público según git. */
export type PublicPublication = "hidden" | "local" | "cloud";

/** Zona de visibilidad de una subbóveda. */
export type VaultZone = "private" | "public";

/** Tipo de contenido de una subbóveda (Work vault aparcado). */
export type VaultType = "documental" | "codigo" | "logica";

/** Acceso del Logical privado sobre lo público. */
export type PublicAccess = "deny" | "allow";

export type ProjectVaultProtocol = {
  vaultSystemVersion: number;
  kind: "project-vault";
  id: string;
  title: string;
  zones: {
    private: string;
    public: string;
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
  subvaults: SubVaultRef[];
  visible: SubVaultRef[];
};
