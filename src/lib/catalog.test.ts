import { describe, expect, test } from "bun:test";
import {
  catalogKey,
  isVerified,
  lookupEntry,
  parseFrontmatter,
  toolkitFromPath,
  type CatalogEntry,
} from "./catalog";
import { isWriteTool } from "../modules/documents/frames/helpers";

const entry = (toolkit: string, slug: string): CatalogEntry => ({
  slug,
  toolkit,
  nombre: slug,
  familia: "Mensajes",
  estado: "completado",
  tipo: "lectura",
  recomendado: ["form"],
  compatible: [],
  incompatible: [],
  path: `Conexiones/${toolkit}/Catálogo/x.md`,
});

describe("toolkitFromPath", () => {
  test("lee el toolkit de la carpeta del catálogo", () => {
    expect(toolkitFromPath("Documentación/Desarrollo/Conexiones/GitHub/Catálogo/Ramas/x.md")).toBe("github");
    expect(toolkitFromPath("Documentación/Desarrollo/Conexiones/Gmail/Catálogo/Enviar/x.md")).toBe("gmail");
  });

  test("devuelve vacío fuera de Conexiones", () => {
    expect(toolkitFromPath("Notas/Catálogo/x.md")).toBe("");
  });
});

describe("parseFrontmatter", () => {
  test("lee escalares y listas de una ficha real", () => {
    const text = [
      "---",
      'tags:',
      "  - composio",
      "slug: \"GMAIL_SEND_EMAIL\"",
      "familia: \"Mensajes\"",
      "estado: \"parcial\"",
      "bloque_compatible:",
      "  - form",
      "  - value",
      "---",
      "# Tool",
    ].join("\n");
    const fm = parseFrontmatter(text);
    expect(fm?.slug).toBe("GMAIL_SEND_EMAIL");
    expect(fm?.familia).toBe("Mensajes");
    expect(fm?.bloque_compatible).toEqual(["form", "value"]);
  });

  test("devuelve null sin frontmatter", () => {
    expect(parseFrontmatter("# Nota\n")).toBeNull();
  });

  test("entiende saltos de línea de Windows", () => {
    expect(parseFrontmatter("---\r\nslug: X\r\n---\r\n")?.slug).toBe("X");
  });
});

describe("lookupEntry", () => {
  const index = new Map<string, CatalogEntry>([
    [catalogKey("github", "GITHUB_GET_A_BRANCH"), entry("github", "GITHUB_GET_A_BRANCH")],
    [catalogKey("gmail", "GMAIL_SEND_EMAIL"), entry("gmail", "GMAIL_SEND_EMAIL")],
    ["GMAIL_SEND_EMAIL", entry("gmail", "GMAIL_SEND_EMAIL")],
  ]);

  test("resuelve por toolkit y slug", () => {
    const found = lookupEntry(index, { slug: "GITHUB_GET_A_BRANCH", toolkit: { slug: "github" } });
    expect(found?.toolkit).toBe("github");
  });

  test("resuelve por slug suelto cuando la tool no trae toolkit", () => {
    expect(lookupEntry(index, { slug: "GMAIL_SEND_EMAIL" })?.toolkit).toBe("gmail");
  });

  test("devuelve undefined sin ficha", () => {
    expect(lookupEntry(index, { slug: "SLACK_SEND_MESSAGE", toolkit: { slug: "slack" } })).toBeUndefined();
  });

  test("no devuelve la ficha de otro toolkit", () => {
    expect(lookupEntry(index, { slug: "GITHUB_GET_A_BRANCH", toolkit: { slug: "gmail" } })).toBeUndefined();
  });
});

test("una ficha completada solo cuenta como probada si la verificación está registrada", () => {
  const card = { ...entry("github", "EXAMPLE"), estado: "completado" };
  expect(isVerified(card)).toBe(false);
  expect(isVerified({ ...card, verificado: true })).toBe(true);
  expect(isVerified({ ...card, estado: "parcial", verificado: true })).toBe(false);
});

describe("isWriteTool por verbo", () => {
  test("detecta escrituras de un toolkit sin etiquetas estándar", () => {
    expect(isWriteTool({ slug: "GMAIL_SEND_EMAIL", tags: ["gmail"] })).toBe(true);
    expect(isWriteTool({ slug: "GMAIL_CREATE_DRAFT", tags: ["gmail"] })).toBe(true);
  });

  test("detecta lecturas por verbo", () => {
    expect(isWriteTool({ slug: "GMAIL_LIST_MESSAGES", tags: ["gmail"] })).toBe(false);
    expect(isWriteTool({ slug: "GMAIL_GET_PROFILE", tags: [] })).toBe(false);
    expect(isWriteTool({ slug: "SLACK_SEARCH_FILES", tags: ["slack"] })).toBe(false);
  });

  test("la etiqueta readonly manda sobre el verbo", () => {
    expect(isWriteTool({ slug: "GITHUB_UPDATE_ISSUE", tags: ["readOnlyHint"] })).toBe(false);
  });

  test("sin pistas sigue asumiendo escritura", () => {
    expect(isWriteTool({ tags: [] })).toBe(true);
  });
});
