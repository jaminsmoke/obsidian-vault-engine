import { describe, expect, test } from "bun:test";
import { withLocale } from "../../i18n";
import {
  encryptionBackend,
  encryptionBackendLabel,
  secretStorageEncryptionState,
  type SafeStorageLike,
} from "./secure";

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
    expect(withLocale("es", () => encryptionBackendLabel("ninguno"))).toBe("Sin cifrado legado");
    expect(withLocale("en", () => encryptionBackendLabel("ninguno"))).toBe("No legacy encryption");
  });

  test("Windows y macOS se tratan como fuertes", () => {
    expect(encryptionBackend("win32", fakeStorage("basic_text"))).toBe("fuerte");
    expect(encryptionBackend("darwin", fakeStorage("basic_text"))).toBe("fuerte");
  });

  test("Linux basic_text → débil", () => {
    expect(encryptionBackend("linux", fakeStorage("basic_text"))).toBe("débil");
    expect(withLocale("es", () => encryptionBackendLabel("débil"))).toBe("Cifrado débil");
  });

  test("Linux libsecret o kwallet → fuerte", () => {
    expect(encryptionBackend("linux", fakeStorage("gnome_libsecret"))).toBe("fuerte");
    expect(encryptionBackend("linux", fakeStorage("kwallet5"))).toBe("fuerte");
  });

  test("Linux sin API o backend raro → desconocido", () => {
    expect(encryptionBackend("linux", fakeStorage())).toBe("desconocido");
    expect(encryptionBackend("linux", fakeStorage("otro"))).toBe("desconocido");
    expect(withLocale("es", () => encryptionBackendLabel("desconocido"))).toBe("Cifrado desconocido");
  });
});

describe("secretStorageEncryptionState (P220)", () => {
  test("combina disponibilidad y fuerza sin afirmar cifrado de más", () => {
    expect(secretStorageEncryptionState(true, "fuerte")).toBe("encrypted");
    expect(secretStorageEncryptionState(true, "débil")).toBe("unencrypted");
    expect(secretStorageEncryptionState(true, "desconocido")).toBe("unknown");
    expect(secretStorageEncryptionState(true, "ninguno")).toBe("unknown");
    expect(secretStorageEncryptionState(false, "fuerte")).toBe("encrypted");
    expect(secretStorageEncryptionState(false, "débil")).toBe("unencrypted");
    expect(secretStorageEncryptionState(false, "ninguno")).toBe("unavailable");
  });
});
