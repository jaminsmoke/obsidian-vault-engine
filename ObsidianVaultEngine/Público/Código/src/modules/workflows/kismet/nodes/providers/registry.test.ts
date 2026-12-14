import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../core/i18n";
import { providerAvailability, providerFor, providerForNode, providerList, providerReasonForNode } from "./registry";
import type { ProviderDefinition, ProviderHost } from "./types";

const ready: ProviderHost = { composioReady: true, dataview: true, templater: true };
const bare: ProviderHost = { composioReady: false, dataview: false, templater: false };

const demo: ProviderDefinition = {
  id: "dataview",
  title: "Demo",
  family: { id: "dataview", label: "Demo", canvas: "4", accent: 0, nodes: [{ type: "vault" } as never] },
  availability: () => ({ available: true }),
};

describe("registro de proveedores (P269)", () => {
  test("los proveedores actuales aportan sus nodos", () => {
    expect(providerList.map((provider) => provider.id)).toEqual(["composio", "dataview", "templater", "http", "mcp"]);
    expect(providerList.map((provider) => provider.family.nodes.map((node) => node.type)))
      .toEqual([["tool", "account"], ["dataview"], ["templater"], ["provider"], ["provider"]]);
    expect(providerForNode("tool")?.id).toBe("composio");
    expect(providerForNode("account")?.id).toBe("composio");
    expect(providerForNode("dataview")?.id).toBe("dataview");
    expect(providerForNode("templater")?.id).toBe("templater");
    expect(providerForNode("print")).toBeUndefined();
  });

  test("sin conexión ni plugins todo está desactivado, con motivo", () => withLocale("es", () => {
    const status = providerAvailability(bare);
    expect(status.composio).toEqual({ available: false, reason: "wf.provider.needsCatalog" });
    expect(status.dataview.reason).toBe("wf.provider.needsDataview");
    expect(status.templater.reason).toBe("wf.provider.needsTemplater");
    expect(providerAvailability(ready).composio).toEqual({ available: true });
  }));

  test("un nodo guardado de un proveedor sin conexión avisa con su motivo", () => {
    expect(providerReasonForNode("tool", bare)).toBe("wf.provider.needsCatalog");
    expect(providerReasonForNode("dataview", bare)).toBe("wf.provider.needsDataview");
    expect(providerReasonForNode("tool", ready)).toBeUndefined();
    expect(providerReasonForNode("print", bare)).toBeUndefined();
  });

  test("un proveedor nuevo entra con la lista, sin tocar el núcleo", () => {
    const providers = [...providerList, demo];
    expect(providerFor("composio", providers)?.title).toBe("Composio");
    expect(providerForNode("vault", providers)?.title).toBe("Demo");
    expect(providerAvailability(ready, providers).composio).toEqual({ available: true });
  });
});
