import { describe, expect, test } from "bun:test";
import { isComposioLink } from "../src/lib/open-external";

describe("isComposioLink", () => {
  test("acepta enlaces https de Composio", () => {
    expect(isComposioLink("https://composio.dev/auth")).toBe(true);
    expect(isComposioLink("https://login.composio.dev/oauth")).toBe(true);
    expect(isComposioLink("https://connect.composio.dev/mcp")).toBe(true);
  });

  test("rechaza otros hosts, http y otros esquemas", () => {
    expect(isComposioLink("https://example.com")).toBe(false);
    expect(isComposioLink("https://composio.dev.evil.test/auth")).toBe(false);
    expect(isComposioLink("http://composio.dev/auth")).toBe(false);
    expect(isComposioLink("file:///C:/Windows/System32")).toBe(false);
    expect(isComposioLink("obsidian://open?vault=x")).toBe(false);
  });

  test("rechaza credenciales y direcciones mal formadas", () => {
    expect(isComposioLink("https://usuario:clave@composio.dev")).toBe(false);
    expect(isComposioLink("no es una url")).toBe(false);
    expect(isComposioLink("")).toBe(false);
  });
});
