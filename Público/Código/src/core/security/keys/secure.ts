import { t } from "../../i18n";

export type SafeStorageLike = {
  isEncryptionAvailable: () => boolean;
  encryptString: (value: string) => Uint8Array;
  decryptString: (value: Uint8Array) => string;
  getSelectedStorageBackend?: () => string;
};

/** Fuerza del cifrado legado de Electron (`safeStorage`). */
export type EncryptionStrength = "fuerte" | "débil" | "desconocido" | "ninguno";

/**
 * Estado efectivo del almacén de secretos a efectos de Estado (P220/P223).
 * `unverifiable` es «no comprobable desde el plugin», distinto del ámbar
 * «sin cifrar».
 */
export type SecretStorageEncryptionState =
  | "encrypted"
  | "unencrypted"
  | "unknown"
  | "unavailable"
  | "unverifiable";

/**
 * Qué se pudo leer de `safeStorage` (P223).
 * `null` / `unavailable`: `@electron/remote` no está en el renderer.
 * `false` / `disabled`: el módulo responde y `isEncryptionAvailable()` es falso.
 * `true` / `available`: el cifrado se pudo confirmar.
 */
export type SafeStorageProbe = "available" | "unavailable" | "disabled";

type SafeStorageInspection = { probe: SafeStorageProbe; storage: SafeStorageLike | null };

/**
 * Combina SecretStorage, la fuerza del backend y si el plugin pudo leer
 * `safeStorage`. En Windows y macOS, si el módulo no está expuesto, el
 * cifrado del sistema (DPAPI / Keychain) sigue activo en el proceso principal.
 */
export function secretStorageEncryptionState(
  secretsAvailable: boolean,
  strength: EncryptionStrength,
  probe: SafeStorageProbe | boolean | null = "available",
  platform: NodeJS.Platform = "linux",
): SecretStorageEncryptionState {
  const kind = normalizeProbe(probe);
  if (kind === "disabled") return "unencrypted";
  if (kind === "unavailable") {
    if (!secretsAvailable) return "unavailable";
    if (platform === "win32" || platform === "darwin") return "encrypted";
    return "unverifiable";
  }
  switch (strength) {
    case "fuerte":
      return "encrypted";
    case "débil":
      return "unencrypted";
    case "desconocido":
      return "unknown";
    case "ninguno":
      return secretsAvailable ? "unverifiable" : "unavailable";
    default: {
      const _exhaustive: never = strength;
      return _exhaustive;
    }
  }
}

function normalizeProbe(probe: SafeStorageProbe | boolean | null): SafeStorageProbe {
  if (probe === null || probe === "unavailable") return "unavailable";
  if (probe === false || probe === "disabled") return "disabled";
  return "available";
}

function inspection(): SafeStorageInspection {
  try {
    const nodeRequire = (window as unknown as { require?: (id: string) => unknown }).require;
    const remote = nodeRequire?.("@electron/remote") as
      | { safeStorage?: Partial<SafeStorageLike> }
      | undefined;
    const storage = remote?.safeStorage;
    if (!storage || typeof storage.isEncryptionAvailable !== "function") {
      return { probe: "unavailable", storage: null };
    }
    let available = false;
    try {
      available = Boolean(storage.isEncryptionAvailable());
    } catch {
      return { probe: "unavailable", storage: null };
    }
    if (!available) return { probe: "disabled", storage: storage as SafeStorageLike };
    if (typeof storage.encryptString !== "function" || typeof storage.decryptString !== "function") {
      return { probe: "unavailable", storage: null };
    }
    return { probe: "available", storage: storage as SafeStorageLike };
  } catch {
    return { probe: "unavailable", storage: null };
  }
}

function getSafeStorage(): SafeStorageLike | null {
  const found = inspection();
  return found.probe === "available" ? found.storage : null;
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
  storage?: SafeStorageLike | null,
  probe?: SafeStorageProbe,
): EncryptionStrength {
  const explicit = storage !== undefined || probe !== undefined;
  const live = explicit ? undefined : inspection();
  const resolvedStorage = explicit ? (storage ?? null) : (live?.storage ?? null);
  const resolvedProbe: SafeStorageProbe =
    probe ?? (explicit ? (resolvedStorage ? "available" : "unavailable") : (live?.probe ?? "unavailable"));
  if (resolvedProbe === "unavailable") {
    // El renderer no ve @electron/remote. Obsidian cifra en el proceso
    // principal: DPAPI en Windows y Keychain en macOS (P223).
    if (platform === "win32" || platform === "darwin") return "fuerte";
    return "ninguno";
  }
  if (resolvedProbe === "disabled") return "débil";
  if (!resolvedStorage) return "ninguno";
  if (platform === "win32" || platform === "darwin") return "fuerte";
  if (platform !== "linux") return "desconocido";

  let backend = "";
  try {
    if (typeof resolvedStorage.getSelectedStorageBackend === "function") {
      backend = String(resolvedStorage.getSelectedStorageBackend() ?? "").toLowerCase();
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
