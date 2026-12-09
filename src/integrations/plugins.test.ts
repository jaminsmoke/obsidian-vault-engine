import { describe, expect, test } from "bun:test";
import { pluginSettingsUri, pluginState } from "./plugins";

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
