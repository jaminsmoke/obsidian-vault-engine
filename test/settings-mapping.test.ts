import { describe, expect, test } from "bun:test";
import {
  applyControlValue,
  readControlValue,
  type SettingsLike,
} from "../src/lib/settings-mapping";

const baseSettings = (): SettingsLike => ({
  baseUrl: "https://backend.composio.dev/api/v3.1",
  userId: "jorgemd",
  toolkits: "github",
  projectId: "proj_1",
  projectName: "obsidian_plugin_composio",
  sessionId: "session_1",
  allowWriteActions: false,
  blockCacheTtl: 60,
  projectApiKey: "ak_secreta",
  orgApiKey: "x_org_secreta",
});

describe("readControlValue", () => {
  test("nunca devuelve las claves", () => {
    const settings = baseSettings();
    expect(readControlValue(settings, "projectApiKey")).toBe("");
    expect(readControlValue(settings, "orgApiKey")).toBe("");
  });

  test("devuelve el resto de valores", () => {
    const settings = baseSettings();
    expect(readControlValue(settings, "userId")).toBe("jorgemd");
    expect(readControlValue(settings, "blockCacheTtl")).toBe(60);
  });
});

describe("applyControlValue", () => {
  test("las claves se delegan al guardado cifrado", () => {
    expect(applyControlValue(baseSettings(), "projectApiKey", "ak_nueva")).toEqual({
      persist: false,
      secret: "project",
    });
    expect(applyControlValue(baseSettings(), "orgApiKey", "x_nueva")).toEqual({
      persist: false,
      secret: "org",
    });
  });

  test("normaliza la URL base", () => {
    const settings = baseSettings();
    expect(applyControlValue(settings, "baseUrl", "  https://example.com///  ")).toEqual({
      persist: true,
    });
    expect(settings.baseUrl).toBe("https://example.com");
  });

  test("User ID vacío vuelve al valor por defecto y reinicia la sesión", () => {
    const settings = baseSettings();
    applyControlValue(settings, "userId", "   ");
    expect(settings.userId).toBe("obsidian-user");
    expect(settings.sessionId).toBe("");

    settings.sessionId = "session_2";
    applyControlValue(settings, "userId", "  otro  ");
    expect(settings.userId).toBe("otro");
    expect(settings.sessionId).toBe("");
  });

  test("los toolkits se recortan y reinician la sesión", () => {
    const settings = baseSettings();
    applyControlValue(settings, "toolkits", "  gmail, slack ");
    expect(settings.toolkits).toBe("gmail, slack");
    expect(settings.sessionId).toBe("");
  });

  test("el proyecto guarda su nombre y reinicia la sesión", () => {
    const settings = baseSettings();
    const projects = [
      { id: "proj_1", name: "uno" },
      { id: "proj_2", name: "dos" },
    ];
    applyControlValue(settings, "projectId", "proj_2", projects);
    expect(settings.projectId).toBe("proj_2");
    expect(settings.projectName).toBe("dos");
    expect(settings.sessionId).toBe("");
  });

  test("la etiqueta del proyecto se recorta y se guarda", () => {
    const settings = baseSettings();
    expect(applyControlValue(settings, "projectName", "  Mi espacio  ")).toEqual({
      persist: true,
    });
    expect(settings.projectName).toBe("Mi espacio");
  });

  test("un proyecto desconocido deja el nombre vacío", () => {
    const settings = baseSettings();
    applyControlValue(settings, "projectId", "proj_9", []);
    expect(settings.projectName).toBe("");
  });

  test("permite alternar las acciones de escritura", () => {
    const settings = baseSettings();
    applyControlValue(settings, "allowWriteActions", true);
    expect(settings.allowWriteActions).toBe(true);
    applyControlValue(settings, "allowWriteActions", false);
    expect(settings.allowWriteActions).toBe(false);
  });

  test("acepta un TTL válido y rechaza vacío, negativo o no numérico", () => {
    const settings = baseSettings();
    expect(applyControlValue(settings, "blockCacheTtl", "300")).toEqual({ persist: true });
    expect(settings.blockCacheTtl).toBe(300);

    expect(applyControlValue(settings, "blockCacheTtl", 0)).toEqual({ persist: true });
    expect(settings.blockCacheTtl).toBe(0);

    for (const invalid of ["", "  ", -5, "abc"]) {
      expect(applyControlValue(settings, "blockCacheTtl", invalid)).toEqual({
        persist: false,
      });
      expect(settings.blockCacheTtl).toBe(0);
    }
  });

  test("ignora claves desconocidas", () => {
    const settings = baseSettings();
    expect(applyControlValue(settings, "inventado", "x")).toEqual({ persist: false });
  });
});
