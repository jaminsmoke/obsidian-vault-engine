import { describe, expect, test } from "bun:test";
import { isWriteTool } from "./tool-kind";

describe("isWriteTool por etiquetas", () => {
  test("detecta tools de escritura por sus tags", () => {
    expect(isWriteTool({ tags: ["write", "gmail"] })).toBe(true);
    expect(isWriteTool({ tags: ["destructive"] })).toBe(true);
  });

  test("las tools de solo lectura no son de escritura", () => {
    expect(isWriteTool({ tags: ["readonly", "github"] })).toBe(false);
  });

  test("sin tags se asume escritura para no ejecutar a ciegas", () => {
    expect(isWriteTool({})).toBe(true);
  });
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
