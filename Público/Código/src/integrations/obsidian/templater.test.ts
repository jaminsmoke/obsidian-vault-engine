import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../core/i18n";
import { createNoteFromTemplate, renderTemplaterText } from "./templater";

const consent = { integrations: { "templater-obsidian": true } };

type CreateArgs = [string, string | undefined, string | undefined, boolean | undefined];

function appWith(
  create: (...args: unknown[]) => Promise<unknown>,
  content = "Plantilla",
) {
  return {
    plugins: {
      plugins: { "templater-obsidian": { templater: { create_new_note_from_template: create } } },
      enabledPlugins: new Set(["templater-obsidian"]),
      manifests: {},
    },
    vault: {
      getFileByPath: (path: string) => path === "Plantillas/Nota.md" ? { path } : null,
      read: async () => content,
    },
  };
}

async function rejection(promise: Promise<unknown>): Promise<Error> {
  const error = await promise.then(() => undefined, (reason: unknown) => reason);
  if (!(error instanceof Error)) throw new Error("Se esperaba un error.");
  return error;
}

describe("renderTemplaterText", () => {
  test("sustituye item, input y data", () => {
    expect(renderTemplaterText(
      "# {{item.titulo}}\n{{input.nota}}\n{{data}}",
      { titulo: "Alfa", id: 1 },
      { nota: "Hoy" },
    )).toBe('# Alfa\nHoy\n{\n  "titulo": "Alfa",\n  "id": 1\n}');
  });

  test("{{item}} y {{data}} serializan el elemento", () => {
    expect(renderTemplaterText("{{item}}", { id: 1 })).toBe('{\n  "id": 1\n}');
  });

  test("escapa <% en los valores cuando se pide", () => {
    const output = renderTemplaterText("{{item.texto}}", { texto: "<% tp.date.now() %>" }, {}, true);
    expect(output).toBe("&lt;% tp.date.now() %>");
    expect(renderTemplaterText("<% tp.file.title %>", {}, {}, true)).toBe("<% tp.file.title %>");
  });

  test("falla si falta una ruta del elemento o un parámetro", () => {
    withLocale("es", () => {
      expect(() => renderTemplaterText("{{item.falta}}", {})).toThrow(
        "El elemento no contiene falta.",
      );
      expect(() => renderTemplaterText("{{input.carpeta}}", {}, {})).toThrow(
        "El parámetro carpeta no está declarado en el nodo de inicio.",
      );
    });
  });
});

describe("createNoteFromTemplate", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("lee la plantilla, interpola y crea la nota", async () => {
    const calls: CreateArgs[] = [];
    const app = appWith(async (...args) => {
      calls.push(args as CreateArgs);
      return { path: "Notas/Alfa.md" };
    }, "Hola {{item.titulo}}");
    const path = await createNoteFromTemplate(app, consent, {
      template: "Plantillas/Nota.md",
      item: { titulo: "Alfa" },
      vars: { nota: "Hoy" },
      folder: "Notas",
      name: "{{item.titulo}}",
      open: true,
    });
    expect(path).toBe("Notas/Alfa.md");
    expect(calls).toEqual([["Hola Alfa", "Notas", "Alfa", true]]);
  });

  test("conserva el this de la API de Templater", async () => {
    const app = appWith(async function (this: { prefix: string }) {
      return { path: this.prefix };
    });
    const templater = (app.plugins.plugins["templater-obsidian"] as {
      templater: { prefix: string; create_new_note_from_template: unknown };
    }).templater;
    templater.prefix = "ok";
    expect(await createNoteFromTemplate(app, consent, {
      template: "Plantillas/Nota.md",
      item: {},
    })).toBe("ok");
  });

  test("escapa <% en el contenido pero no en el nombre", async () => {
    let content = "";
    let name = "";
    const app = appWith(async (rendered: unknown, _folder: unknown, filename: unknown) => {
      content = String(rendered);
      name = String(filename);
      return { path: "Notas/x.md" };
    }, "{{item.texto}}");
    await createNoteFromTemplate(app, consent, {
      template: "Plantillas/Nota.md",
      item: { texto: "<% tp.date.now() %>" },
      name: "{{item.texto}}",
    });
    expect(content).toBe("&lt;% tp.date.now() %>");
    expect(name).toBe("<% tp.date.now() %>");
  });

  test("exige consentimiento, plugin y plantilla", async () => {
    const app = appWith(async () => ({ path: "x.md" }));
    expect((await rejection(createNoteFromTemplate(app, { integrations: {} }, {
      template: "Plantillas/Nota.md", item: {},
    }))).message).toContain("Templater no está autorizado. Actívalo en Ajustes → Integraciones.");
    expect((await rejection(createNoteFromTemplate(
      { plugins: { plugins: {} }, vault: {} },
      consent,
      { template: "Plantillas/Nota.md", item: {} },
    ))).message).toContain("Templater no está instalado o habilitado.");
    expect((await rejection(createNoteFromTemplate(app, consent, {
      template: "Plantillas/Otra.md", item: {},
    }))).message).toContain("No se encontró la plantilla Plantillas/Otra.md.");
  });

  test("envuelve el error de creación y valida el resultado", async () => {
    expect((await rejection(createNoteFromTemplate(
      appWith(async () => { throw new Error("boom"); }),
      consent,
      { template: "Plantillas/Nota.md", item: {} },
    ))).message).toContain("Templater no pudo crear la nota: boom");
    expect((await rejection(createNoteFromTemplate(
      appWith(async () => undefined),
      consent,
      { template: "Plantillas/Nota.md", item: {} },
    ))).message).toContain("Templater no devolvió la nota creada.");
  });
});

function withLocale(lang: string, fn: () => void): void {
  setLocaleOverride(lang);
  try {
    fn();
  } finally {
    setLocaleOverride(null);
  }
}
