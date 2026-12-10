import { describe, expect, test } from "bun:test";
import {
  hasIntegrationConsent, migrateTemplaterConsent, pluginSettingsUri, pluginState,
  setIntegrationConsent, TEMPLATER_PLUGIN_ID,
} from "./plugins";

describe("consentimiento de integraciones", () => {
  test("migra la clave antigua sin reactivar una decisión explícita", () => {
    const legacy = { integrations: { templater: true } as Record<string, boolean> };
    expect(migrateTemplaterConsent(legacy)).toBe(true);
    expect(legacy.integrations).toEqual({ [TEMPLATER_PLUGIN_ID]: true });
    setIntegrationConsent(legacy, TEMPLATER_PLUGIN_ID, false);
    expect(migrateTemplaterConsent(legacy)).toBe(false);
    expect(hasIntegrationConsent(legacy, TEMPLATER_PLUGIN_ID)).toBe(false);

    const revoked = { integrations: { templater: true, [TEMPLATER_PLUGIN_ID]: false } as Record<string, boolean> };
    expect(migrateTemplaterConsent(revoked)).toBe(true);
    expect(revoked.integrations).toEqual({ [TEMPLATER_PLUGIN_ID]: false });
  });

  test("no convierte el legado desactivado en consentimiento", () => {
    const settings = { integrations: { templater: false } as Record<string, boolean> };
    expect(migrateTemplaterConsent(settings)).toBe(true);
    expect(hasIntegrationConsent(settings, TEMPLATER_PLUGIN_ID)).toBe(false);
    expect(settings.integrations).toEqual({});
  });
});

describe("pluginState", () => {
  test("detecta un plugin habilitado por el registro de instancias", () => {
    expect(pluginState({ plugins: { plugins: { dataview: {} } } }, "dataview")).toBe(
      "enabled",
    );
  });

  test("detecta un plugin habilitado por enabledPlugins (Set o array)", () => {
    expect(
      pluginState({ plugins: { enabledPlugins: new Set(["dataview"]) } }, "dataview"),
    ).toBe("enabled");
    expect(
      pluginState({ plugins: { enabledPlugins: ["templater-obsidian"] } }, "templater-obsidian"),
    ).toBe("enabled");
  });

  test("distingue instalado pero deshabilitado por manifests", () => {
    expect(
      pluginState({ plugins: { manifests: { dataview: {} } } }, "dataview"),
    ).toBe("disabled");
  });

  test("sin rastro del plugin devuelve missing", () => {
    expect(pluginState({ plugins: {} }, "dataview")).toBe("missing");
    expect(pluginState({}, "dataview")).toBe("missing");
    expect(pluginState(null, "dataview")).toBe("missing");
  });

  test("tolera un app.plugins inesperado", () => {
    expect(pluginState({ plugins: "x" }, "dataview")).toBe("missing");
  });
});

describe("pluginSettingsUri", () => {
  test("codifica el id y apunta al navegador de complementos", () => {
    expect(pluginSettingsUri("dataview")).toBe("obsidian://show-plugin?id=dataview");
    expect(pluginSettingsUri("templater-obsidian")).toBe(
      "obsidian://show-plugin?id=templater-obsidian",
    );
  });
});
