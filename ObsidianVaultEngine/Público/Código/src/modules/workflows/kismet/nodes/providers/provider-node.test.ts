import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../core/i18n";
import { dataPins } from "../node-pins";
import { pinType } from "../pin-types";
import type { ProviderNode } from "../types";
import { parseProviderNode } from "./parse";
import { providerPresentation } from "./presentation";
import { providerList, providerNodeFor } from "./registry";
import type { ProviderDefinition, ProviderRunContext } from "./types";

/** Proveedor de prueba con un nodo que el núcleo no conoce (P272). */
const demo: ProviderDefinition = {
  id: "dataview",
  title: "Demo",
  family: { id: "dataview", label: "Demo", canvas: "4", accent: 0, nodes: [] },
  availability: () => ({ available: true }),
  nodes: [
    {
      op: "echo",
      title: "Echo",
      icon: "radio",
      fields: [{ key: "text", label: "Texto" }],
      pins: () => [
        { key: "text", label: "Texto", direction: "input", type: pinType("String") },
      ],
      run: (_node: ProviderNode, context: ProviderRunContext) => context.values.text,
    },
  ],
};

// El proveedor de prueba sustituye a Dataview en esta lista: el id es fijo.
const providers = [...providerList.filter((provider) => provider.id !== "dataview"), demo];

describe("nodos de proveedor (P272)", () => {
  test("el registro encuentra el nodo por proveedor y op", () => {
    expect(providerNodeFor("dataview", "echo", providers)?.title).toBe("Echo");
    expect(providerNodeFor("dataview", "nope", providers)).toBeUndefined();
    expect(providerNodeFor("nada", "echo", providers)).toBeUndefined();
  });

  test("se lee delegando en el registro", () => {
    const node = parseProviderNode(
      { id: "n1", type: "provider", provider: "dataview", op: "echo", values: { text: "hola" } },
      "n1", undefined, providers,
    );
    expect(node).toEqual({
      id: "n1", type: "provider", provider: "dataview", op: "echo", values: { text: "hola" },
    });
  });

  test("el proveedor puede validar sus campos", () => {
    const strict: ProviderDefinition = {
      ...demo,
      nodes: [{
        op: "echo",
        title: "Echo",
        parse: (data, id) => {
          const values = data.values as Record<string, unknown> | undefined;
          if (typeof values?.text !== "string") throw new Error("falta text");
          return { id, type: "provider", provider: "dataview", op: "echo", values };
        },
      }],
    };
    const node = parseProviderNode(
      { id: "n1", provider: "dataview", op: "echo", values: { text: "ok" } },
      "n1",
      undefined,
      [...providerList.filter((provider) => provider.id !== "dataview"), strict],
    );
    expect(node.values).toEqual({ text: "ok" });
    expect(() => parseProviderNode(
      { id: "n1", provider: "dataview", op: "echo" }, "n1", undefined, [...providerList.filter((provider) => provider.id !== "dataview"), strict],
    )).toThrow("falta text");
  });

  test("sus pines y su ejecución vienen del proveedor", () => {
    const node = parseProviderNode(
      { id: "n1", provider: "dataview", op: "echo", values: { text: "hola" } },
      "n1",
      undefined,
      providers,
    );
    expect(providerNodeFor(node.provider, node.op, providers)?.pins?.(node))
      .toEqual([{ key: "text", label: "Texto", direction: "input", type: pinType("String") }]);
    const output = providerNodeFor("dataview", "echo", providers)?.run?.(node, {
      values: { text: "hola" }, item: undefined,
    });
    expect(output).toBe("hola");
    // El flujo sigue entrando y saliendo: la tarjeta se dibuja como cualquier nodo.
    const keys = dataPins(node).map((pin) => pin.key);
    expect(keys).toContain("data-in");
    expect(keys).toContain("data-next");
  });

  test("la tarjeta y el panel usan lo que declara el proveedor", () => {
    const node = parseProviderNode(
      { id: "n1", provider: "dataview", op: "echo", values: { text: "hola" } },
      "n1", undefined, providers,
    );
    expect(providerPresentation(node, providers)).toMatchObject({ title: "Echo", icon: "radio" });
    expect(providerPresentation(node, providers)?.fields).toEqual([{ key: "text", label: "Texto" }]);
  });

  test("avisos claros si el nodo no encaja", () => withLocale("es", () => {
    expect(() => parseProviderNode({ id: "n1" }, "n1", undefined, providers))
      .toThrow("necesita `provider` y `op`");
    expect(() => parseProviderNode({ id: "n1", provider: "x", op: "y" }, "n1", undefined, providers))
      .toThrow("no está en el registro");
  }));
});
