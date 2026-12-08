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
  toolkit: "github",
  nombre: "Ver una variable de repositorio",
  familia: "Repositorios",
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

  test("el respaldo conserva la lista de incompatibles y excluye lecturas para una escritura", () => {
    const write = tool({ tags: ["destructiveHint"] });
    const card = entry({ recomendado: ["list"], compatible: ["table"], incompatible: ["actions"] });
    expect(blockOptions(card, write)).toEqual(["form", "button"]);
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

  test("recupera un bloque CRLF para el slug exacto", () => {
    const fence = "```";
    const sample = (slug: string) => [fence + "composio", 'type: "form"', `tool: ${slug}`, fence].join("\r\n");
    const text = sample("OTRA_TOOL") + "\r\n\r\n" + sample(tool().slug);
    expect(extractBlock(text, "form", tool().slug)).toBe(`type: "form"\ntool: ${tool().slug}`);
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
    expect(Bun.YAML.parse(text)).toMatchObject({ columns: [{ label: "Resultado", path: "" }] });
    expect(text).not.toContain("rows:");
  });

  test("actions genera el botón y conserva sus argumentos", () => {
    const text = synthesizeBlock(tool(), "actions", entry());
    expect(Bun.YAML.parse(text)).toMatchObject({
      buttons: [{ tool: tool().slug, args: { name: "TEST" } }],
    });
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

  test("la cuenta del panel reemplaza la del ejemplo y queda fuera de args", () => {
    const ficha = ["```composio", "type: form", `tool: ${tool().slug}`, "account: anterior", "```"].join("\n");
    const block = buildBlockSnippet(tool(), "form", entry(), ficha, "cuenta-elegida");
    expect(Bun.YAML.parse(block.split("\n").slice(1, -2).join("\n"))).toEqual({
      type: "form", tool: tool().slug, account: "cuenta-elegida",
    });
  });
});
