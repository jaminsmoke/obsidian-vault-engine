import { describe, expect, test } from "bun:test";
import { blockOptions, buildBlockSnippet, extractBlock, synthesizeBlock } from "../src/lib/snippet";
import type { ComposioTool } from "../src/api/composio";
import type { CatalogEntry } from "../src/lib/catalog";

const tool = (over: Partial<ComposioTool> = {}): ComposioTool =>
  ({
    slug: "GITHUB_GET_A_REPOSITORY_VARIABLE",
    name: "Get a repository variable",
    description: "Devuelve el valor de una variable: con dos puntos",
    tags: ["readOnlyHint"],
    input_parameters: {
      type: "object",
      properties: {
        owner: { type: "string", default: "jaminsmoke" },
        repo: { type: "string", default: "obsidian-composio-tools" },
        name: { type: "string", default: "TEST" },
      },
      required: ["owner", "repo", "name"],
    },
    ...over,
  });

const entry = (over: Partial<CatalogEntry> = {}): CatalogEntry => ({
  slug: "GITHUB_GET_A_REPOSITORY_VARIABLE",
  nombre: "Ver una variable de repositorio",
  estado: "completado",
  tipo: "lectura",
  recomendado: ["form"],
  compatible: ["form", "value", "actions"],
  incompatible: ["list", "table", "chart"],
  path: "Catálogo/Repositorios/x.md",
  ...over,
});

describe("blockOptions", () => {
  test("pone primero el recomendado y respeta el orden de la ficha", () => {
    expect(blockOptions(entry({ recomendado: ["value"], compatible: ["value", "form"] }), tool())).toEqual([
      "value",
      "form",
    ]);
  });

  test("nunca ofrece bloques incompatibles", () => {
    const options = blockOptions(entry({ recomendado: ["list"], compatible: ["list", "form"] }), tool());
    expect(options).toEqual(["form"]);
  });

  test("sin ficha cae en la heurística y ofrece form primero", () => {
    expect(blockOptions(undefined, tool())[0]).toBe("form");
  });
});

describe("extractBlock", () => {
  test("devuelve el bloque del tipo pedido", () => {
    const text = "```composio\ntype: value\ntool: X\n```\n\n```composio\ntype: form\ntool: X\nfields:\n  - key: a\n```\n";
    expect(extractBlock(text, "form")).toContain("type: form");
    expect(extractBlock(text, "value")).toContain("type: value");
  });

  test("devuelve null si no hay ese tipo", () => {
    expect(extractBlock("```composio\ntype: form\ntool: X\n```", "list")).toBeNull();
  });
});

describe("synthesizeBlock", () => {
  test("genera un formulario con campos obligatorios y valores por defecto", () => {
    const text = synthesizeBlock(tool(), "form", entry());
    expect(text).toContain("tool: GITHUB_GET_A_REPOSITORY_VARIABLE");
    expect(text).toContain("  - key: owner");
    expect(text).toContain('    default: "jaminsmoke"');
    expect(text).toContain("    required: true");
    expect(text).toContain("submit: Ejecutar");
  });

  test("entrecomilla descripciones con dos puntos para que el YAML no se rompa", () => {
    const text = synthesizeBlock(tool(), "form", entry());
    const description = text.split("\n").find((line) => line.startsWith("description:"));
    expect(description).toBeDefined();
    expect(description?.startsWith('description: "')).toBe(true);
    expect(description?.endsWith('"')).toBe(true);
    expect(description).toContain("con dos puntos");
  });

  test("los bloques de colección llevan args y no inventan rutas", () => {
    const text = synthesizeBlock(tool(), "list", entry());
    expect(text).toContain("args:");
    expect(text).toContain('  owner: "jaminsmoke"');
    expect(text).not.toContain("path: items");
    expect(text).not.toContain("{{name}}");
  });

  test("la tabla usa columnas, no la clave rows", () => {
    const text = synthesizeBlock(tool(), "table", entry());
    expect(text).toContain("columns: []");
    expect(text).not.toContain("rows:");
  });
});

describe("buildBlockSnippet", () => {
  test("usa el ejemplo de la ficha cuando existe", () => {
    const ficha = "```composio\ntype: form\ntool: GITHUB_GET_A_REPOSITORY_VARIABLE\nfields:\n  - key: owner\n    default: \"otro\"\n```";
    const text = buildBlockSnippet(tool(), "form", entry(), ficha);
    expect(text).toContain("default: \"otro\"");
    expect(text.startsWith("```composio")).toBe(true);
    expect(text.trimEnd().endsWith("```")).toBe(true);
  });

  test("sintetiza cuando la ficha no trae ese tipo", () => {
    const text = buildBlockSnippet(tool(), "form", entry(), "```composio\ntype: value\ntool: X\n```");
    expect(text).toContain("tool: GITHUB_GET_A_REPOSITORY_VARIABLE");
    expect(text).toContain("fields:");
  });
});
