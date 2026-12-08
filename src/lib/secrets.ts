import type { App } from "obsidian";

/** IDs fijos (minúsculas y guiones) para no chocar con otros plugins. */
export const PROJECT_API_KEY_SECRET_ID = "composio-tools-project-api-key";
export const ORG_API_KEY_SECRET_ID = "composio-tools-org-api-key";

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
        throw new Error(`ID de secreto inválido: ${id}`);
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

  if (input.secretId && store) {
    const fromStore = store.getSecret(input.secretId);
    if (fromStore != null && fromStore !== "") {
      return {
        value: fromStore,
        secretId: input.secretId,
        clearEncrypted: Boolean(input.encrypted),
        dirty: Boolean(input.encrypted),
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
        warning: `no se pudo descifrar la ${label} API key.`,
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
      warning:
        `SecretStorage no está disponible; la ${label} API key sigue en el cifrado legado.`,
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
      warning:
        `SecretStorage no está disponible; la ${label} API key no se persistirá en claro.`,
    };
  }

  if (input.secretId && !store) {
    return {
      value: "",
      secretId: input.secretId,
      clearEncrypted: false,
      dirty: false,
      warning:
        `SecretStorage no está disponible; no se pudo leer la ${label} API key vinculada.`,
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
      try {
        store.setSecret(id, "");
      } catch {
        // Sin deleteSecret en la API: desvincular basta.
      }
    }
    return { ok: true, secretId: "", warning: "" };
  }

  if (!store) {
    return {
      ok: false,
      secretId: "",
      warning:
        `SecretStorage no está disponible; no se pudo guardar la ${label} API key.`,
    };
  }

  try {
    store.setSecret(id, trimmed);
    return { ok: true, secretId: id, warning: "" };
  } catch (error) {
    const detail = error instanceof Error ? error.message : "error desconocido";
    return {
      ok: false,
      secretId: "",
      warning: `no se pudo guardar la ${label} API key en SecretStorage (${detail}).`,
    };
  }
}
