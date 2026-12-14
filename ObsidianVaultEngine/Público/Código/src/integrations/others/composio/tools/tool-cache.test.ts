import { describe, expect, test } from "bun:test";
import type { ComposioTool } from "../client";
import { TOOL_CACHE_SHAPE, compactTool } from "./tool-cache";

const tool = {
  slug: "DEMO_TOOL",
  name: "Demo tool",
  description: "Demo",
  toolkit: { slug: "github", name: "GitHub", logo: "https://example.com/logo.png" },
  no_auth: false,
  tags: ["readonly"],
  output_parameters: { type: "object" },
  input_parameters: {
    type: "object",
    required: ["owner", "mode"],
    properties: {
      owner: { type: "string", description: "Owner", title: "Owner", examples: ["a"] },
      mode: { type: "string", description: "Mode", enum: ["a", "b"], default: "a" },
      payload: { type: "object", default: { nested: true } },
    },
  },
} as unknown as ComposioTool;

describe("compactTool", () => {
  test("conserva required, enum y default del esquema", () => {
    const compact = compactTool(tool);
    const properties = compact.input_parameters?.properties ?? {};
    const mode = properties.mode;

    expect(compact.input_parameters?.required).toEqual(["owner", "mode"]);
    expect(mode.enum).toEqual(["a", "b"]);
    expect(mode.default).toBe("a");
    expect(properties.owner?.description).toBe("Owner");
  });

  test("conserva defaults de objetos para el textarea", () => {
    const compact = compactTool(tool);
    const payload = compact.input_parameters?.properties?.payload;
    if (!payload) throw new Error("payload no compactado");
    expect(payload.default).toEqual({ nested: true });
  });

  test("descarta lo que no usa el panel", () => {
    const compact = compactTool(tool);
    const owner = compact.input_parameters?.properties?.owner as Record<string, unknown>;

    expect("title" in owner).toBe(false);
    expect("examples" in owner).toBe(false);
  });

  test("conserva output_parameters para tipar la salida (P268)", () => {
    const compact = compactTool({
      ...tool,
      output_parameters: {
        type: "object",
        properties: { title: { type: "string", description: "Título", title: "Title" } },
      },
    } as ComposioTool);

    expect(compact.output_parameters?.type).toBe("object");
    expect(compact.output_parameters?.properties?.title).toEqual({ type: "string", description: "Título" });
  });

  test("mantiene identidad, toolkit y tags", () => {
    const compact = compactTool(tool);

    expect(compact.slug).toBe("DEMO_TOOL");
    expect(compact.toolkit).toEqual({
      slug: "github",
      name: "GitHub",
      logo: "https://example.com/logo.png",
    });
    expect(compact.tags).toEqual(["readonly"]);
  });

  test("admite herramientas sin esquema y fija la forma de la caché", () => {
    const compact = compactTool({ slug: "X", name: "X", description: "" });

    expect(compact.input_parameters).toBeUndefined();
    expect(compact.output_parameters).toBeUndefined();
    expect(TOOL_CACHE_SHAPE).toBe(3);
  });
});
