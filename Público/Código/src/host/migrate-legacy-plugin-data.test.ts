import { describe, expect, test } from "bun:test";
import { LEGACY_PLUGIN_ID, PLUGIN_ID } from "../core/plugin-identity";
import { migrateLegacyPluginData, pluginInstallDir } from "./migrate-legacy-plugin-data";

describe("pluginInstallDir", () => {
  test("apunta a la carpeta del id nuevo", () => {
    expect(pluginInstallDir(".obsidian")).toBe(`.obsidian/plugins/${PLUGIN_ID}`);
  });
});

describe("migrateLegacyPluginData", () => {
  test("no hace nada si ya hay data del plugin nuevo", async () => {
    let saved: unknown = null;
    const plugin = {
      loadData: async () => ({ projectId: "ya" }),
      saveData: async (data: unknown) => {
        saved = data;
      },
      app: { vault: { configDir: ".obsidian", adapter: { exists: async () => true } } },
    };
    expect(await migrateLegacyPluginData(plugin as never)).toBe(false);
    expect(saved).toBeNull();
  });

  test("copia data.json legado cuando el nuevo está vacío", async () => {
    let saved: unknown = null;
    const legacy = { userId: "jorge", integrations: { dataview: true } };
    const plugin = {
      loadData: async () => null,
      saveData: async (data: unknown) => {
        saved = data;
      },
      app: {
        vault: {
          configDir: ".obsidian",
          adapter: {
            exists: async (path: string) =>
              path === `.obsidian/plugins/${LEGACY_PLUGIN_ID}/data.json`,
            read: async () => JSON.stringify(legacy),
          },
        },
      },
    };
    expect(await migrateLegacyPluginData(plugin as never)).toBe(true);
    expect(saved).toEqual(legacy);
  });

  test("falla en silencio sin archivo legado", async () => {
    const plugin = {
      loadData: async () => ({}),
      saveData: async () => undefined,
      app: {
        vault: {
          configDir: ".obsidian",
          adapter: { exists: async () => false },
        },
      },
    };
    expect(await migrateLegacyPluginData(plugin as never)).toBe(false);
  });
});
