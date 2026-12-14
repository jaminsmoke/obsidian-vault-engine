import { describe, expect, test } from "bun:test";
import { isInsertTarget } from "./insert-target";

describe("isInsertTarget", () => {
  test("solo notas Markdown en modo source", () => {
    expect(isInsertTarget({ viewType: "markdown", fileExtension: "md", mode: "source" })).toBe(true);
    expect(isInsertTarget({ viewType: "markdown", fileExtension: "MD", mode: "source" })).toBe(true);
    expect(isInsertTarget({ viewType: "markdown", fileExtension: "md", mode: "preview" })).toBe(false);
    expect(isInsertTarget({ viewType: "canvas", fileExtension: "canvas", mode: "source" })).toBe(false);
    expect(isInsertTarget({ viewType: "markdown", fileExtension: "txt", mode: "source" })).toBe(false);
  });
});
