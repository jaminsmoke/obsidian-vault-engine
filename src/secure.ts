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
