type RemoteSafeStorage = {
  isEncryptionAvailable: () => boolean;
  encryptString: (value: string) => Uint8Array;
  decryptString: (value: Uint8Array) => string;
};

function getSafeStorage(): RemoteSafeStorage | null {
  try {
    const nodeRequire = (window as unknown as { require?: (id: string) => unknown }).require;
    const remote = nodeRequire?.("@electron/remote") as
      | { safeStorage?: Partial<RemoteSafeStorage> }
      | undefined;
    const storage = remote?.safeStorage;
    if (
      storage &&
      typeof storage.isEncryptionAvailable === "function" &&
      storage.isEncryptionAvailable() &&
      typeof storage.encryptString === "function" &&
      typeof storage.decryptString === "function"
    ) {
      return storage as RemoteSafeStorage;
    }
  } catch {
    // safeStorage is not available on this platform.
  }
  return null;
}

export function isEncryptionAvailable(): boolean {
  return getSafeStorage() !== null;
}

export function encryptSecret(value: string): string | null {
  const storage = getSafeStorage();
  if (!storage || !value) return null;
  try {
    const encrypted = storage.encryptString(value);
    return Buffer.from(encrypted).toString("base64");
  } catch {
    return null;
  }
}

export function decryptSecret(value: string): string | null {
  const storage = getSafeStorage();
  if (!storage || !value) return null;
  try {
    const bytes = Uint8Array.from(Buffer.from(value, "base64"));
    return storage.decryptString(bytes);
  } catch {
    return null;
  }
}
