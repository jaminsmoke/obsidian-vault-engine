import { describe, expect, test } from "bun:test";
import {
  ICONIC_PLUGIN_ID,
  projectVaultFolderIcons,
  projectVaultIconStatus,
  syncProjectVaultIcons,
} from "./iconic";

function appWithIcons(fileIcons: Record<string, { icon?: string }> = {}) {
  let saves = 0;
  const settings = { fileIcons };
  return {
    app: {
      plugins: {
        plugins: {
          [ICONIC_PLUGIN_ID]: {
            settings,
            getFileItem: (id: string) => ({
              id,
              icon: settings.fileIcons[id]?.icon ?? null,
              color: null,
            }),
            saveFileIcon: (
              file: { id: string },
              icon: string | null,
              _color: string | null,
            ) => {
              if (icon) settings.fileIcons[file.id] = { icon };
              else delete settings.fileIcons[file.id];
              saves += 1;
            },
            saveSettings: async () => {
              saves += 1;
            },
          },
        },
      },
    },
    settings,
    saves: () => saves,
  };
}

describe("projectVaultFolderIcons", () => {
  test("cubre zonas y subbóvedas tipadas", () => {
    const paths = projectVaultFolderIcons().map((spec) => spec.path);
    expect(paths).toContain("Público");
    expect(paths).toContain("Privado");
    expect(paths).toContain("Público/Código");
    expect(paths).toContain("Privado/Documental");
    expect(paths).toContain("Público/Lógica");
    expect(paths).not.toContain("Público/Lógica/Workspaces");
    expect(projectVaultFolderIcons()).toHaveLength(8);
  });
});

describe("projectVaultIconStatus (P199)", () => {
  test("sin consentimiento no aplica y no cuenta pendientes", () => {
    const { app } = appWithIcons();
    expect(projectVaultIconStatus(app, { integrations: {} })).toEqual({
      applicable: false,
      pending: 0,
    });
  });

  test("cuenta los iconos que faltan sin escribir", () => {
    const { app } = appWithIcons({
      Privado: { icon: "lucide-lock" },
    });
    const status = projectVaultIconStatus(app, {
      integrations: { [ICONIC_PLUGIN_ID]: true },
    });
    expect(status.applicable).toBe(true);
    expect(status.pending).toBe(projectVaultFolderIcons().length - 1);
  });
});

describe("syncProjectVaultIcons", () => {
  test("sin consentimiento o sin plugin no escribe", () => {
    const { app } = appWithIcons();
    expect(syncProjectVaultIcons(app, { integrations: {} })).toEqual({
      applied: 0,
      skipped: 0,
      ok: false,
    });
    expect(
      syncProjectVaultIcons(
        { plugins: { plugins: {} } },
        { integrations: { [ICONIC_PLUGIN_ID]: true } },
      ),
    ).toEqual({ applied: 0, skipped: 0, ok: false });
  });

  test("aplica iconos faltantes y es idempotente", () => {
    const { app, settings, saves } = appWithIcons();
    const first = syncProjectVaultIcons(app, {
      integrations: { [ICONIC_PLUGIN_ID]: true },
    });
    expect(first.ok).toBe(true);
    expect(first.applied).toBe(8);
    expect(settings.fileIcons["Público"]?.icon).toBe("lucide-globe");
    expect(settings.fileIcons["Privado"]?.icon).toBe("lucide-lock");
    expect(settings.fileIcons["Público/Código"]?.icon).toBe("lucide-code");
    expect(saves()).toBe(8);

    const second = syncProjectVaultIcons(app, {
      integrations: { [ICONIC_PLUGIN_ID]: true },
    });
    expect(second.applied).toBe(0);
    expect(second.skipped).toBe(8);
    expect(saves()).toBe(8);
  });

  test("no pisa un icono personalizado salvo overwrite", () => {
    const { app, settings } = appWithIcons({ Público: { icon: "lucide-star" } });
    const result = syncProjectVaultIcons(app, {
      integrations: { [ICONIC_PLUGIN_ID]: true },
    });
    expect(settings.fileIcons["Público"]?.icon).toBe("lucide-star");
    expect(result.applied).toBe(7);
    expect(result.skipped).toBe(1);

    const forced = syncProjectVaultIcons(
      app,
      { integrations: { [ICONIC_PLUGIN_ID]: true } },
      { overwrite: true },
    );
    expect(forced.applied).toBe(1);
    expect(settings.fileIcons["Público"]?.icon).toBe("lucide-globe");
  });
});
