import { describe, expect, test } from "bun:test";
import { isDocumentBarTarget } from "../src/lib/document-bar-target";

describe("isDocumentBarTarget", () => {
  test("acepta Markdown .md en modo source", () => {
    expect(
      isDocumentBarTarget({
        viewType: "markdown",
        fileExtension: "md",
        mode: "source",
      }),
    ).toBe(true);
  });

  test("acepta extensión MD en mayúsculas", () => {
    expect(
      isDocumentBarTarget({
        viewType: "markdown",
        fileExtension: "MD",
        mode: "source",
      }),
    ).toBe(true);
  });

  test("rechaza modo lectura", () => {
    expect(
      isDocumentBarTarget({
        viewType: "markdown",
        fileExtension: "md",
        mode: "preview",
      }),
    ).toBe(false);
  });

  test("rechaza canvas y otras vistas", () => {
    expect(
      isDocumentBarTarget({
        viewType: "canvas",
        fileExtension: "canvas",
        mode: "source",
      }),
    ).toBe(false);
    expect(
      isDocumentBarTarget({
        viewType: "composio-workpage",
        fileExtension: "workpage",
        mode: "source",
      }),
    ).toBe(false);
  });

  test("rechaza extensiones que no son md", () => {
    expect(
      isDocumentBarTarget({
        viewType: "markdown",
        fileExtension: "workflow",
        mode: "source",
      }),
    ).toBe(false);
  });
});
