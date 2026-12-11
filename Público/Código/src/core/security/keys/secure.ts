import { t } from "../../i18n";

export type SafeStorageLike = {
  isEncryptionAvailable: () => boolean;
  encryptString: (value: string) => Uint8Array;
  decryptString: (value: Uint8Array) => string;
  getSelectedStorageBackend?: () => string;
};

/** Fuerza del cifrado legado de Electron (`safeStorage`). */
export type EncryptionStrength = "fuerte" | "débil" | "desconocido" | "ninguno";

/** Estado efectivo del almacén de secretos a efectos de Estado (P220). */
export type SecretStorageEncryptionState = "encrypted" | "unencrypted" | "unknown" | "unavailable";

/**
 * Combina la disponibilidad de SecretStorage de Obsidian con la fuerza del
 * backend de Electron: sin backend conocido nunca se afirma cifrado.
 */
export function secretStorageEncryptionState(
  secretsAvailable: boolean,
  strength: EncryptionStrength,
): SecretStorageEncryptionState {
  switch (strength) {
    case "fuerte":
      return "encrypted";
    case "débil":
      return "unencrypted";
    case "desconocido":
      return "unknown";
    case "ninguno":
      return secretsAvailable ? "unknown" : "unavailable";
    default: {
      const _exhaustive: never = strength;
      return _exhaustive;
    }
  }
}

function getSafeStorage(): SafeStorageLike | null {
  try {
    const nodeRequire = (window as unknown as { require?: (id: string) => unknown }).require;
    const remote = nodeRequire?.("@electron/remote") as
      | { safeStorage?: Partial<SafeStorageLike> }
      | undefined;
    const storage = remote?.safeStorage;
    if (
      storage &&
      typeof storage.isEncryptionAvailable === "function" &&
      storage.isEncryptionAvailable() &&
      typeof storage.encryptString === "function" &&
      typeof storage.decryptString === "function"
    ) {
      return storage as SafeStorageLike;
    }
  } catch {
    // safeStorage is not available on this platform.
  }
  return null;
}

export function isEncryptionAvailable(): boolean {
  return getSafeStorage() !== null;
}

/**
 * Clasifica el backend de `safeStorage` (legado). SecretStorage de Obsidian
 * no usa esto; solo importa cuando se cae al cifrado de Electron.
 */
export function encryptionBackend(
  platform: NodeJS.Platform = process.platform,
  storage: SafeStorageLike | null = getSafeStorage(),
): EncryptionStrength {
  if (!storage) return "ninguno";
  if (platform === "win32" || platform === "darwin") return "fuerte";
  if (platform !== "linux") return "desconocido";

  let backend = "";
  try {
    if (typeof storage.getSelectedStorageBackend === "function") {
      backend = String(storage.getSelectedStorageBackend() ?? "").toLowerCase();
    }
  } catch {
    return "desconocido";
  }
  if (!backend) return "desconocido";
  if (backend === "basic_text") return "débil";
  if (backend === "gnome_libsecret" || backend.startsWith("kwallet")) return "fuerte";
  return "desconocido";
}

/** Texto corto para badges y la fila de almacén. */
export function encryptionBackendLabel(strength: EncryptionStrength): string {
  switch (strength) {
    case "fuerte":
      return t("secure.legacy");
    case "débil":
      return t("secure.weak");
    case "desconocido":
      return t("secure.unknown");
    case "ninguno":
      return t("secure.none");
    default: {
      const _exhaustive: never = strength;
      return _exhaustive;
    }
  }
}

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function fromBase64(value: string): Uint8Array {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

export function encryptSecret(value: string): string | null {
  const storage = getSafeStorage();
  if (!storage || !value) return null;
  try {
    return toBase64(storage.encryptString(value));
  } catch {
    return null;
  }
}

export function decryptSecret(value: string): string | null {
  const storage = getSafeStorage();
  if (!storage || !value) return null;
  try {
    return storage.decryptString(fromBase64(value));
  } catch {
    return null;
  }
}
