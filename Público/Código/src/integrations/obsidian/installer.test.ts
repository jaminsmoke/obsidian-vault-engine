import { describe, expect, mock, test } from "bun:test";
import {
  assistedHost,
  installAssisted,
  latestManifestUrl,
  parseManifest,
  resolveLatestManifest,
} from "./installer";
import type { RecommendedPlugin } from "./plugins";

const recommended: RecommendedPlugin = {
  id: "dataview",
  repo: "blacksmithgu/obsidian-dataview",
  nameKey: "integrations.dataviewName",
  descKey: "integrations.dataviewDesc",
};

const manifest = {
  id: "dataview",
  name: "Dataview",
  version: "0.5.70",
  minAppVersion: "0.15.0",
};

function fakeApp(installed = true, enabled = true) {
  const installPlugin = mock(async () => installed);
  const enablePluginAndSave = mock(async () => enabled);
  return {
    app: { plugins: { installPlugin, enablePluginAndSave } },
    installPlugin,
    enablePluginAndSave,
  };
}

describe("assistedHost", () => {
  test("detecta los métodos internos y los enlaza", async () => {
    const spies = fakeApp();
    const host = assistedHost(spies.app);
    expect(host).not.toBeNull();
    await host?.enablePluginAndSave("dataview");
    expect(spies.enablePluginAndSave).toHaveBeenCalledWith("dataview");
  });

  test("sin app.plugins o sin métodos devuelve null", () => {
    expect(assistedHost(null)).toBeNull();
    expect(assistedHost({})).toBeNull();
    expect(assistedHost({ plugins: {} })).toBeNull();
  });
});

describe("latestManifestUrl", () => {
  test("apunta al último release del repo", () => {
    expect(latestManifestUrl("blacksmithgu/obsidian-dataview")).toBe(
      "https://github.com/blacksmithgu/obsidian-dataview/releases/latest/download/manifest.json",
    );
  });
});

describe("parseManifest", () => {
  test("acepta el manifest esperado", () => {
    expect(parseManifest(manifest, "dataview")).toEqual(manifest);
  });

  test("rechaza id, versión o nombre inválidos", () => {
    expect(parseManifest(manifest, "templater-obsidian")).toBeNull();
    expect(parseManifest({ ...manifest, version: "" }, "dataview")).toBeNull();
    expect(parseManifest({ ...manifest, name: 2 }, "dataview")).toBeNull();
    expect(parseManifest(null, "dataview")).toBeNull();
  });
});

describe("resolveLatestManifest", () => {
  test("descarga y valida el manifest", async () => {
    const fetchJson = mock(async () => manifest);
    expect(await resolveLatestManifest(fetchJson, recommended)).toEqual(manifest);
    expect(fetchJson).toHaveBeenCalledWith(latestManifestUrl(recommended.repo));
  });

  test("un manifest inválido o un fallo de red devuelve null", async () => {
    expect(await resolveLatestManifest(async () => ({ id: "otro" }), recommended)).toBeNull();
    expect(
      await resolveLatestManifest(async () => {
        throw new Error("sin red");
      }, recommended),
    ).toBeNull();
  });
});

describe("installAssisted", () => {
  test("instala, habilita y devuelve ok", async () => {
    const spies = fakeApp();
    const result = await installAssisted(spies.app, recommended, manifest);
    expect(result).toEqual({ ok: true });
    expect(spies.installPlugin).toHaveBeenCalledWith(
      recommended.repo,
      manifest.version,
      manifest,
    );
    expect(spies.enablePluginAndSave).toHaveBeenCalledWith("dataview");
  });

  test("si falla la instalación no intenta habilitar", async () => {
    const spies = fakeApp(false);
    const result = await installAssisted(spies.app, recommended, manifest);
    expect(result).toEqual({ ok: false, reason: "install" });
    expect(spies.enablePluginAndSave).not.toHaveBeenCalled();
  });

  test("si falla la habilitación lo indica", async () => {
    const spies = fakeApp(true, false);
    const result = await installAssisted(spies.app, recommended, manifest);
    expect(result).toEqual({ ok: false, reason: "enable" });
  });

  test("sin API interna devuelve unsupported", async () => {
    const result = await installAssisted({}, recommended, manifest);
    expect(result).toEqual({ ok: false, reason: "unsupported" });
  });
});
