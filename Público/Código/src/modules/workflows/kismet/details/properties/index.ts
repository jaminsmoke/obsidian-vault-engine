import { nodeLibrary } from "../../nodes/library";
import { callProperties } from "./call";
import type { PropertyContext } from "./context";
import { controlProperties } from "./control";
import { dataProperties } from "./data";
import { eventProperties } from "./event";
import { outputProperties } from "./output";
import { variableProperties } from "./variable";

/** Secciones de propiedades de la familia del nodo (P249). */
export function familyProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  switch (nodeLibrary[node.type].family) {
    case "event":
      if (node.type === "event") eventProperties(parent, { ...context, node });
      return;
    case "call": return callProperties(parent, context);
    case "control": return controlProperties(parent, context);
    case "variable": return variableProperties(parent, context);
    case "data": return dataProperties(parent, context);
    case "output": return outputProperties(parent, context);
  }
}
