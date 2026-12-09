import { describe, expect, test } from "bun:test";
import { withLocale } from "../../i18n";
import {
  applyBaseUrl,
  applyControlValue,
  readControlValue,
  validateBaseUrl,
  type SettingsLike,
} from "./settings";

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
  modoSeguro: false,
  carpetasConfiables: ["Paneles"],
  permitirConfirmFalse: false,
  dominiosImagenPermitidos: [],
  workspacesEnabled: true,
  documentBar: true,
  assistedInstall: false,
});

describe("readControlValue", () => {
  test("nunca devuelve las claves", () => {
    const settings = baseSettings();
    expect(readControlValue(settings, "projectApiKey")).toBe("");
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
  });

  test("normaliza la URL base de Composio", () => {
    const settings = baseSettings();
    expect(
      applyControlValue(settings, "baseUrl", "  https://backend.composio.dev/api/v3.1///  "),
    ).toEqual({ persist: true });
    expect(settings.baseUrl).toBe("https://backend.composio.dev/api/v3.1");
  });

  test("aplica el toggle de la barra de documento", () => {
    const settings = baseSettings();
    expect(applyControlValue(settings, "documentBar", false)).toEqual({ persist: true });
    expect(settings.documentBar).toBe(false);
  });

  test("no guarda una URL base imposible", () => {
    const settings = baseSettings();
    const before = settings.baseUrl;
    const update = applyControlValue(settings, "baseUrl", "http://backend.composio.dev");
    expect(update.persist).toBe(false);
    expect(update.error).toMatch(/https/);
    expect(settings.baseUrl).toBe(before);
  });

  test("un host ajeno pide confirmación y no cambia nada", () => {
    const settings = baseSettings();
    const update = applyControlValue(settings, "baseUrl", "https://proxy.example.com/api///");
    expect(update).toMatchObject({
      persist: false,
      confirmHost: "proxy.example.com",
      pendingBaseUrl: "https://proxy.example.com/api",
    });
    expect(settings.baseUrl).toBe("https://backend.composio.dev/api/v3.1");

    applyBaseUrl(settings, update.pendingBaseUrl ?? "");
    expect(settings.baseUrl).toBe("https://proxy.example.com/api");
    expect(settings.sessionId).toBe("");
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

  test("guarda el modo seguro y las carpetas/hosts desde texto", () => {
    const settings = baseSettings();
    expect(applyControlValue(settings, "modoSeguro", true)).toEqual({ persist: true });
    expect(settings.modoSeguro).toBe(true);
    expect(applyControlValue(settings, "carpetasConfiables", " Paneles, Workflows ")).toEqual({
      persist: true,
    });
    expect(settings.carpetasConfiables).toEqual(["Paneles", "Workflows"]);
    expect(readControlValue(settings, "carpetasConfiables")).toBe("Paneles, Workflows");
    expect(applyControlValue(settings, "permitirConfirmFalse", true)).toEqual({ persist: true });
    expect(settings.permitirConfirmFalse).toBe(true);
    expect(
      applyControlValue(settings, "dominiosImagenPermitidos", "github.com, Example.com"),
    ).toEqual({ persist: true });
    expect(settings.dominiosImagenPermitidos).toEqual(["github.com", "example.com"]);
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

  test("Workspaces exige Project API key para activar", () => {
    const settings = baseSettings();
    settings.projectApiKey = "";
    expect(
      withLocale("es", () => applyControlValue(settings, "workspacesEnabled", true)),
    ).toEqual({
      persist: false,
      error: "Configura la Project API key antes de activar Workspaces.",
    });
    expect(settings.workspacesEnabled).toBe(true);

    settings.projectApiKey = "ak_ok";
    expect(applyControlValue(settings, "workspacesEnabled", false)).toEqual({ persist: true });
    expect(settings.workspacesEnabled).toBe(false);
    expect(applyControlValue(settings, "workspacesEnabled", true)).toEqual({ persist: true });
    expect(settings.workspacesEnabled).toBe(true);
  });

  test("ignora claves desconocidas", () => {
    const settings = baseSettings();
    expect(applyControlValue(settings, "inventado", "x")).toEqual({ persist: false });
  });
});

describe("validateBaseUrl", () => {
  test("acepta composio.dev y sus subdominios", () => {
    expect(validateBaseUrl("https://backend.composio.dev/api/v3.1")).toMatchObject({
      ok: true,
      host: "backend.composio.dev",
      pideConfirmar: false,
    });
    expect(validateBaseUrl("https://composio.dev").ok).toBe(true);
  });

  test("exige https y rechaza credenciales, consulta y fragmento", () => {
    withLocale("es", () => {
      expect(validateBaseUrl("http://composio.dev").motivo).toMatch(/https/);
      expect(validateBaseUrl("https://usuario:clave@composio.dev").motivo).toMatch(/usuario/);
      expect(validateBaseUrl("https://composio.dev?x=1").motivo).toMatch(/consulta/);
      expect(validateBaseUrl("https://composio.dev#x").motivo).toMatch(/fragmento/);
    });
  });

  test("los motivos de rechazo salen en inglés con el idioma en", () => {
    withLocale("en", () => {
      expect(validateBaseUrl("https://usuario:clave@composio.dev").motivo).toMatch(/username/);
      expect(validateBaseUrl("https://composio.dev?x=1").motivo).toMatch(/query/);
    });
  });

  test("pide confirmación con un host ajeno", () => {
    const check = validateBaseUrl("https://proxy.example.com/api");
    expect(check).toMatchObject({
      ok: false,
      host: "proxy.example.com",
      pideConfirmar: true,
    });
    expect(check.motivo).toContain("proxy.example.com");
  });

  test("rechaza vacío, texto mal formado y dominios parecidos", () => {
    expect(validateBaseUrl("   ").ok).toBe(false);
    expect(validateBaseUrl("no es una url").ok).toBe(false);
    for (const host of ["https://composio.dev.evil.test", "https://fakecomposio.dev"]) {
      const check = validateBaseUrl(host);
      expect(check.ok).toBe(false);
      expect(check.pideConfirmar).toBe(true);
    }
  });
});
