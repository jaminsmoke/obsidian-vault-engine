import { nodeLibrary } from "../../nodes/library";
import { callProperties } from "./call";
import type { PropertyContext } from "./context";
import { controlProperties } from "./control";
import { dataProperties } from "./data";
import { eventProperties } from "./event";
import { outputProperties } from "./output";
import { providerProperties } from "./provider";
import { variableProperties } from "./variable";
import { vaultProperties } from "./vault";

/** Secciones de propiedades de la familia del nodo (P249). */
export function familyProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  const family = nodeLibrary[node.type].family;
  switch (family) {
    case "event":
      if (node.type === "event") eventProperties(parent, { ...context, node });
      return;
    case "composio":
    case "dataview":
    case "templater":
      return callProperties(parent, context);
    case "control": return controlProperties(parent, context);
    case "variable": return variableProperties(parent, context);
    case "data": return dataProperties(parent, context);
    case "vault":
      if (node.type === "call") return callProperties(parent, context);
      return vaultProperties(parent, context);
    case "output":
      if (node.type === "provider") return providerProperties(parent, node);
      return outputProperties(parent, context);
    case "http":
    case "mcp":
      return;
    default: {
      const _exhaustive: never = family;
      return _exhaustive;
    }
  }
}
