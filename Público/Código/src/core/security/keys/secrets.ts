import type { App } from "obsidian";
import { t } from "../../i18n";

/** IDs fijos (minúsculas y guiones) para no chocar con otros plugins. */
export const PROJECT_API_KEY_SECRET_ID = "vault-engine-project-api-key";
export const ORG_API_KEY_SECRET_ID = "vault-engine-org-api-key";
/** Secret ids del plugin `composio-tools` (migración). */
export const LEGACY_PROJECT_API_KEY_SECRET_ID = "composio-tools-project-api-key";
export const LEGACY_ORG_API_KEY_SECRET_ID = "composio-tools-org-api-key";

/** Subconjunto de `app.secretStorage` que usamos (simulable en tests). */
export type SecretStore = {
  getSecret(id: string): string | null;
  setSecret(id: string, secret: string): void;
  listSecrets(): string[];
};

export type SecretKind = "project" | "org";

export function secretIdFor(kind: SecretKind): string {
  return kind === "project" ? PROJECT_API_KEY_SECRET_ID : ORG_API_KEY_SECRET_ID;
}

/** Devuelve el almacén nativo o null si Obsidian no lo expone. */
export function getAppSecretStore(app: App | null | undefined): SecretStore | null {
  const storage = (app as App | undefined)?.secretStorage as Partial<SecretStore> | undefined;
  if (
    !storage ||
    typeof storage.getSecret !== "function" ||
    typeof storage.setSecret !== "function" ||
    typeof storage.listSecrets !== "function"
  ) {
    return null;
  }
  return storage as SecretStore;
}

export type MemorySecretStore = SecretStore & { readonly data: Map<string, string> };

/** Almacén en memoria para tests. */
export function createMemorySecretStore(
  initial: Record<string, string> = {},
): MemorySecretStore {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getSecret(id: string): string | null {
      return data.has(id) ? (data.get(id) as string) : null;
    },
    setSecret(id: string, secret: string): void {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
        throw new Error(t("secrets.invalidId", { id }));
      }
      data.set(id, secret);
    },
    listSecrets(): string[] {
      return [...data.keys()];
    },
  };
}

export type MigrationInput = {
  /** Texto cifrado legado (`safeStorage`). */
  encrypted: string;
  /** Id ya vinculado a SecretStorage. */
  secretId: string;
  /** Valor en claro que pudiera quedar en data.json (legado muy antiguo). */
  plaintext: string;
};

export type MigrationOutcome = {
  /** Clave en claro lista para memoria, o vacío. */
  value: string;
  /** Id a persistir en data.json (vacío si no hay clave). */
  secretId: string;
  /** Hay que borrar el campo cifrado en data.json. */
  clearEncrypted: boolean;
  /** Persistió algo nuevo en SecretStorage o limpió el cifrado. */
  dirty: boolean;
  /** Motivo para un Notice; vacío si todo fue bien. */
  warning: string;
};

/**
 * Resuelve la clave al cargar ajustes: SecretStorage primero; si no, migra
 * desde el cifrado legado; si SecretStorage no está, no pierde la clave.
 */
export function resolveSecretOnLoad(
  kind: SecretKind,
  input: MigrationInput,
  store: SecretStore | null,
  decrypt: (encrypted: string) => string | null,
): MigrationOutcome {
  const id = secretIdFor(kind);
  const label = kind === "project" ? "Project" : "Organization";

  if (store) {
    const candidates = [input.secretId, id];
    if (kind === "project") candidates.push(LEGACY_PROJECT_API_KEY_SECRET_ID);
    if (kind === "org") candidates.push(LEGACY_ORG_API_KEY_SECRET_ID);
    for (const candidate of candidates) {
      if (!candidate) continue;
      const fromStore = store.getSecret(candidate);
      if (fromStore == null || fromStore === "") continue;
      const dirty = Boolean(input.encrypted) || candidate !== id;
      if (candidate !== id) {
        try {
          store.setSecret(id, fromStore);
        } catch {
          return {
            value: fromStore,
            secretId: candidate,
            clearEncrypted: Boolean(input.encrypted),
            dirty: Boolean(input.encrypted),
            warning: "",
          };
        }
      }
      return {
        value: fromStore,
        secretId: id,
        clearEncrypted: Boolean(input.encrypted),
        dirty,
        warning: "",
      };
    }
  }

  if (input.encrypted) {
    const plain = decrypt(input.encrypted);
    if (!plain) {
      return {
        value: "",
        secretId: input.secretId,
        clearEncrypted: false,
        dirty: false,
        warning: t("secrets.decryptFail", { label }),
      };
    }
    if (store) {
      store.setSecret(id, plain);
      return {
        value: plain,
        secretId: id,
        clearEncrypted: true,
        dirty: true,
        warning: "",
      };
    }
    return {
      value: plain,
      secretId: "",
      clearEncrypted: false,
      dirty: false,
      warning: t("secrets.noStoreLegacy", { label }),
    };
  }

  if (input.plaintext) {
    if (store) {
      store.setSecret(id, input.plaintext);
      return {
        value: input.plaintext,
        secretId: id,
        clearEncrypted: false,
        dirty: true,
        warning: "",
      };
    }
    return {
      value: input.plaintext,
      secretId: "",
      clearEncrypted: false,
      dirty: false,
      warning: t("secrets.noStorePlain", { label }),
    };
  }

  if (input.secretId && !store) {
    return {
      value: "",
      secretId: input.secretId,
      clearEncrypted: false,
      dirty: false,
      warning: t("secrets.noStoreRead", { label }),
    };
  }

  return {
    value: "",
    secretId: "",
    clearEncrypted: false,
    dirty: false,
    warning: "",
  };
}

/**
 * True si quedan restos de la Organization API key (retirada en 0.5.12).
 * No lee ni expone el valor: solo indica si hay que limpiar.
 */
export function hasLegacyOrgKey(data: {
  orgApiKey?: string;
  orgApiKeyEncrypted?: string;
  orgApiKeySecretId?: string;
} | null | undefined): boolean {
  if (!data) return false;
  return Boolean(
    data.orgApiKey?.trim() ||
      data.orgApiKeyEncrypted?.trim() ||
      data.orgApiKeySecretId?.trim(),
  );
}

/** Escribe o desvincula una clave en SecretStorage. */
export function writeSecret(
  kind: SecretKind,
  value: string,
  store: SecretStore | null,
): { ok: boolean; secretId: string; warning: string } {
  const trimmed = value.trim();
  const id = secretIdFor(kind);
  const label = kind === "project" ? "Project" : "Organization";

  if (!trimmed) {
    if (store) {
      const legacy =
        kind === "project" ? LEGACY_PROJECT_API_KEY_SECRET_ID : LEGACY_ORG_API_KEY_SECRET_ID;
      for (const key of [id, legacy]) {
        try {
          store.setSecret(key, "");
        } catch {
          // Sin deleteSecret en la API: desvincular basta.
        }
      }
    }
    return { ok: true, secretId: "", warning: "" };
  }

  if (!store) {
    return {
      ok: false,
      secretId: "",
      warning: t("secrets.noStoreSave", { label }),
    };
  }

  try {
    store.setSecret(id, trimmed);
    return { ok: true, secretId: id, warning: "" };
  } catch (error) {
    const detail = error instanceof Error ? error.message : t("secrets.unknownError");
    return {
      ok: false,
      secretId: "",
      warning: t("secrets.saveFail", { label, detail }),
    };
  }
}
