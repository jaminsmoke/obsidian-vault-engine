import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../core/i18n";
import { initHygieneLines, initIgnoreKey, initReportKey, initWarningLines } from "./init-messages";

describe("mensaje del init (P178)", () => {
  test("una bóveda ya inicializada y sin cambios lo dice", () => {
    expect(
      initReportKey({ already: true, created: 0, ignoreUnchanged: true, incomplete: false }),
    ).toBe("vs.init.already");
  });

  test("la primera inicialización y los cambios reales usan el mensaje de hecho", () => {
    expect(
      initReportKey({ already: false, created: 0, ignoreUnchanged: true, incomplete: false }),
    ).toBe("vs.init.done");
    expect(
      initReportKey({ already: true, created: 2, ignoreUnchanged: true, incomplete: false }),
    ).toBe("vs.init.done");
    expect(
      initReportKey({ already: true, created: 0, ignoreUnchanged: false, incomplete: false }),
    ).toBe("vs.init.done");
  });

  test("lo incompleto gana a cualquier otro estado", () => {
    expect(
      initReportKey({ already: true, created: 0, ignoreUnchanged: true, incomplete: true }),
    ).toBe("vs.init.incomplete");
  });
});

describe("estado del .gitignore en el init (P189)", () => {
  test("en una bóveda vacía lo crea la propia inicialización", () => {
    expect(initIgnoreKey("unchanged", false)).toBe("vs.ignore.created");
    expect(initIgnoreKey("created", false)).toBe("vs.ignore.created");
  });

  test("con un .gitignore previo distingue ya estaba y añadido", () => {
    expect(initIgnoreKey("unchanged", true)).toBe("vs.ignore.unchanged");
    expect(initIgnoreKey("updated", true)).toBe("vs.ignore.changed");
    expect(initIgnoreKey("needed", false)).toBe("vs.ignore.changed");
  });
});

describe("avisos del init según Git (P190)", () => {
  const outside = "Archivos fuera de las zonas: 0.";

  test("sin repositorio no habla de archivos ya versionados", () => {
    withLocale("es", () => {
      const text = initWarningLines({
        outside,
        ignoreResult: "unchanged",
        hadGitignore: false,
        git: "none",
      }).join("\n");
      expect(text).toContain("Se ha creado .gitignore");
      expect(text).not.toContain("versionados");
    });
  });

  test("con repositorio mantiene el aviso de archivos ya versionados", () => {
    withLocale("es", () => {
      const text = initWarningLines({
        outside,
        ignoreResult: "unchanged",
        hadGitignore: true,
        git: "remote",
      }).join("\n");
      expect(text).toContain("versionados");
    });
  });

  test("si falló la comprobación sin Git usa el mensaje neutro", () => {
    withLocale("es", () => {
      const text = initWarningLines({
        outside,
        ignoreResult: null,
        hadGitignore: true,
        git: "none",
      }).join("\n");
      expect(text).toContain("No se pudo comprobar .gitignore");
      expect(text).not.toContain("versionados");
    });
  });
});

describe("higiene del app.json en el informe del init (P191)", () => {
  test("sin permiso dice que no se tocó", () => {
    withLocale("es", () => {
      expect(initHygieneLines({ allowed: false, changes: null })).toEqual([
        "No se modificó el app.json de Obsidian (higiene no autorizada).",
      ]);
    });
  });

  test("con permiso detalla filtros y extensión", () => {
    withLocale("es", () => {
      const lines = initHygieneLines({
        allowed: true,
        changes: { filtersAdded: ["node_modules", ".git"], showUnsupportedFiles: true },
      });
      expect(lines[0]).toContain("node_modules, .git");
      expect(lines[1]).toContain("Detectar todas las extensiones");
    });
  });

  test("con permiso y sin cambios dice que ya estaba", () => {
    withLocale("es", () => {
      expect(
        initHygieneLines({
          allowed: true,
          changes: { filtersAdded: [], showUnsupportedFiles: false },
        }),
      ).toEqual(["No se modificó el app.json de Obsidian: ya tenía los valores."]);
    });
  });
});
