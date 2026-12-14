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
    expect(secretStorageEncryptionState(true, "ninguno")).toBe("unverifiable");
    expect(secretStorageEncryptionState(false, "fuerte")).toBe("encrypted");
    expect(secretStorageEncryptionState(false, "débil")).toBe("unencrypted");
    expect(secretStorageEncryptionState(false, "ninguno")).toBe("unavailable");
  });

  test("null, false y true de safeStorage no confunden Windows con Linux (P223)", () => {
    expect(secretStorageEncryptionState(true, "ninguno", null, "win32")).toBe("encrypted");
    expect(secretStorageEncryptionState(true, "ninguno", null, "darwin")).toBe("encrypted");
    expect(secretStorageEncryptionState(true, "ninguno", null, "linux")).toBe("unverifiable");
    expect(secretStorageEncryptionState(true, "débil", false, "linux")).toBe("unencrypted");
    expect(secretStorageEncryptionState(true, "fuerte", false, "win32")).toBe("unencrypted");
    expect(secretStorageEncryptionState(true, "fuerte", true, "darwin")).toBe("encrypted");
    expect(secretStorageEncryptionState(false, "ninguno", null, "linux")).toBe("unavailable");
  });
});

describe("encryptionBackend sin módulo (P223)", () => {
  test("Windows y macOS se tratan como cifrado del sistema si el módulo no está", () => {
    expect(encryptionBackend("win32", null, "unavailable")).toBe("fuerte");
    expect(encryptionBackend("darwin", null, "unavailable")).toBe("fuerte");
    expect(encryptionBackend("linux", null, "unavailable")).toBe("ninguno");
  });

  test("isEncryptionAvailable falso es sin cifrar, también en Windows", () => {
    expect(encryptionBackend("win32", fakeStorage(), "disabled")).toBe("débil");
    expect(encryptionBackend("linux", fakeStorage("basic_text"), "disabled")).toBe("débil");
  });
});
