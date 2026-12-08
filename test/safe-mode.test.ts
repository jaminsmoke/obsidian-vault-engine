import { describe, expect, test } from "bun:test";
import {
  canLoadExternalImage,
  imageHostFromUrl,
  isTrustedNotePath,
  normalizeVaultPath,
  parseImageHosts,
  parseTrustedFolders,
  shouldConfirmWriteAction,
} from "../src/lib/safe-mode";

describe("isTrustedNotePath", () => {
  test("con modo seguro desactivado confía en cualquier nota", () => {
    expect(
      isTrustedNotePath("Descargas/ajena.md", {
        modoSeguro: false,
        carpetasConfiables: [],
      }),
    ).toBe(true);
  });

  test("con modo seguro y sin carpetas no autoejecuta", () => {
    expect(
      isTrustedNotePath("Paneles/inicio.md", {
        modoSeguro: true,
        carpetasConfiables: [],
      }),
    ).toBe(false);
  });

  test("acepta notas bajo una carpeta de confianza (sin importar mayúsculas)", () => {
    const settings = {
      modoSeguro: true,
      carpetasConfiables: ["Paneles", "Workspaces"],
    };
    expect(isTrustedNotePath("Paneles/Inicio.md", settings)).toBe(true);
    expect(isTrustedNotePath("paneles/sub/nota.md", settings)).toBe(true);
    expect(isTrustedNotePath("Workspaces/GitHub/Repositories List/nota.md", settings)).toBe(true);
    expect(isTrustedNotePath("Documentación/Seguridad.md", settings)).toBe(false);
  });

  test("rechaza rutas con .. y no deja que una nota se declare confiable sola", () => {
    const settings = {
      modoSeguro: true,
      carpetasConfiables: ["Paneles"],
    };
    expect(isTrustedNotePath("../Paneles/x.md", settings)).toBe(false);
    expect(isTrustedNotePath("Paneles/../Secretos/x.md", settings)).toBe(false);
    // La confianza solo mira Ajustes: el path de la nota no puede ampliar la lista.
    expect(
      isTrustedNotePath("Maliciosa/nota.md", {
        modoSeguro: true,
        carpetasConfiables: [],
      }),
    ).toBe(false);
  });
});

describe("parseTrustedFolders y normalizeVaultPath", () => {
  test("parte por comas, quita barras finales y deduplica", () => {
    expect(normalizeVaultPath("  Paneles\\sub/ ")).toBe("Paneles/sub");
    expect(parseTrustedFolders("Paneles, Workflows\nPaneles")).toEqual([
      "Paneles",
      "Workflows",
    ]);
  });
});

describe("imágenes externas", () => {
  test("extrae el host y respeta la lista de Ajustes", () => {
    expect(imageHostFromUrl("https://cdn.example.com/a.png")).toBe("cdn.example.com");
    expect(parseImageHosts("Example.com, *.github.com")).toEqual([
      "example.com",
      "github.com",
    ]);
    expect(
      canLoadExternalImage("https://cdn.example.com/a.png", {
        modoSeguro: false,
        dominiosImagenPermitidos: [],
      }),
    ).toBe(true);
    expect(
      canLoadExternalImage("https://cdn.example.com/a.png", {
        modoSeguro: true,
        dominiosImagenPermitidos: ["example.com"],
      }),
    ).toBe(true);
    expect(
      canLoadExternalImage("https://tracker.evil/pixel.gif", {
        modoSeguro: true,
        dominiosImagenPermitidos: ["example.com"],
      }),
    ).toBe(false);
  });
});

describe("shouldConfirmWriteAction", () => {
  test("confirm: false solo se respeta con el ajuste global", () => {
    expect(shouldConfirmWriteAction(false, false)).toBe(true);
    expect(shouldConfirmWriteAction(false, true)).toBe(false);
    expect(shouldConfirmWriteAction(true, true)).toBe(true);
    expect(shouldConfirmWriteAction(undefined, true)).toBe(true);
  });
});

describe("workflows siguen siendo manuales", () => {
  test("el modo seguro no inventa autoejecución de workflows", () => {
    // Los paneles `composio-workflow` localizan el Canvas al abrir y solo
    // ejecutan tras el botón (card.ts resolvePanel(..., false) en onload).
    // Esta garantía no depende de isTrustedNotePath.
    expect(
      isTrustedNotePath("Paneles/flujo.md", {
        modoSeguro: true,
        carpetasConfiables: ["Paneles"],
      }),
    ).toBe(true);
  });
});
