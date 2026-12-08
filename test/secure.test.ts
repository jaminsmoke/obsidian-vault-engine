import { describe, expect, test } from "bun:test";
import {
  encryptionBackend,
  encryptionBackendLabel,
  type SafeStorageLike,
} from "../src/lib/secure";

function fakeStorage(backend?: string): SafeStorageLike {
  return {
    isEncryptionAvailable: () => true,
    encryptString: (value) => new TextEncoder().encode(value),
    decryptString: (bytes) => new TextDecoder().decode(bytes),
    getSelectedStorageBackend: backend === undefined ? undefined : () => backend,
  };
}

describe("encryptionBackend", () => {
  test("sin almacén → ninguno", () => {
    expect(encryptionBackend("linux", null)).toBe("ninguno");
    expect(encryptionBackendLabel("ninguno")).toBe("Sin cifrado legado");
  });

  test("Windows y macOS se tratan como fuertes", () => {
    expect(encryptionBackend("win32", fakeStorage("basic_text"))).toBe("fuerte");
    expect(encryptionBackend("darwin", fakeStorage("basic_text"))).toBe("fuerte");
  });

  test("Linux basic_text → débil", () => {
    expect(encryptionBackend("linux", fakeStorage("basic_text"))).toBe("débil");
    expect(encryptionBackendLabel("débil")).toBe("Cifrado débil");
  });

  test("Linux libsecret o kwallet → fuerte", () => {
    expect(encryptionBackend("linux", fakeStorage("gnome_libsecret"))).toBe("fuerte");
    expect(encryptionBackend("linux", fakeStorage("kwallet5"))).toBe("fuerte");
  });

  test("Linux sin API o backend raro → desconocido", () => {
    expect(encryptionBackend("linux", fakeStorage())).toBe("desconocido");
    expect(encryptionBackend("linux", fakeStorage("otro"))).toBe("desconocido");
    expect(encryptionBackendLabel("desconocido")).toBe("Cifrado desconocido");
  });
});
