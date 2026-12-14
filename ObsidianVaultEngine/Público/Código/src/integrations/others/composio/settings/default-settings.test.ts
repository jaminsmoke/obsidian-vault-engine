import { describe, expect, test } from "bun:test";
import { DEFAULT_SETTINGS } from "./default-settings";

describe("DEFAULT_SETTINGS", () => {
  test("apunta al backend actual de Composio", () => {
    expect(DEFAULT_SETTINGS.baseUrl).toBe(
      "https://backend.composio.dev/api/v3.1",
    );
  });

  test("arranca sin claves ni sesiones", () => {
    expect("orgApiKey" in DEFAULT_SETTINGS).toBe(false);
    expect("orgApiKeyEncrypted" in DEFAULT_SETTINGS).toBe(false);
    expect("orgApiKeySecretId" in DEFAULT_SETTINGS).toBe(false);
    expect(DEFAULT_SETTINGS.projectApiKey).toBe("");
    expect(DEFAULT_SETTINGS.sessionId).toBe("");
    expect(DEFAULT_SETTINGS.executionSessionId).toBe("");
    expect(DEFAULT_SETTINGS.keyRevision).toBe(0);
    expect(DEFAULT_SETTINGS.sessionVersion).toBe(1);
  });

  test("arranca en modo lectura y con el asistente pendiente", () => {
    expect(DEFAULT_SETTINGS.allowWriteActions).toBe(false);
    expect(DEFAULT_SETTINGS.modoSeguro).toBe(false);
    expect(DEFAULT_SETTINGS.permitirConfirmFalse).toBe(false);
    expect(DEFAULT_SETTINGS.onboardingDone).toBe(false);
    expect(DEFAULT_SETTINGS.onboardingSkipped).toBe(false);
    expect(DEFAULT_SETTINGS.pluginsPrompted).toBe(false);
    expect(DEFAULT_SETTINGS.pluginsSkipped).toEqual([]);
    expect(DEFAULT_SETTINGS.integrations).toEqual({});
    expect(DEFAULT_SETTINGS.assistedInstall).toBe(true);
  });

  test("arranca en la sección Estado", () => {
    expect(DEFAULT_SETTINGS.settingsSection).toBe("integrations");
    expect(DEFAULT_SETTINGS.gruposPlegados).toEqual({});
  });

  test("las listas arrancan vacías y son independientes", () => {
    expect(DEFAULT_SETTINGS.carpetasConfiables).toEqual([]);
    expect(DEFAULT_SETTINGS.dominiosImagenPermitidos).toEqual([]);
    expect(DEFAULT_SETTINGS.carpetasConfiables).not.toBe(
      DEFAULT_SETTINGS.dominiosImagenPermitidos,
    );
  });
});
