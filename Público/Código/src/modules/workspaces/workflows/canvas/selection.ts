import { isRecord } from "../../../../core/data/guards";
import type { CanvasSurface } from "./native";
import { cardNodeId, type Yaml } from "../document/rewrite";

export type NodeSelection = { path: string; nodeId?: string };

type SelectionCanvas = {
  selection?: Set<unknown>;
  nodes?: Map<string, unknown>;
  selectOnly?: (node: unknown) => void;
  updateSelection?: (...args: unknown[]) => unknown;
};

/** Texto de la tarjeta de un nodo del Canvas, si lo tiene. */
function cardText(node: unknown): string | undefined {
  if (!isRecord(node) || typeof node.getData !== "function") return undefined;
  const data = (node.getData as () => unknown)();
  return isRecord(data) && typeof data.text === "string" ? data.text : undefined;
}

/**
 * Id del nodo de workflow elegido. Solo cuenta cuando hay una única tarjeta
 * seleccionada y esa tarjeta declara un nodo.
 */
export function selectedWorkflowNodeId(
  nodes: readonly unknown[],
  yaml: Yaml,
): string | undefined {
  if (nodes.length !== 1) return undefined;
  const text = cardText(nodes[0]);
  return text === undefined ? undefined : cardNodeId(text, yaml);
}

/**
 * Avisa de la selección del Canvas mientras dure la suscripción.
 *
 * Obsidian no expone un evento de selección: `selectionChanged` es un booleano
 * y la selección vive en `canvas.selection`. Se envuelve `updateSelection` en la
 * instancia, igual que `withCanvasMenu` hace con el menú de creación, y se
 * restaura al dejar de escuchar.
 */
/**
 * Elige en el workflow la tarjeta de ese nodo, como si se hubiera pulsado
 * en ella. Devuelve `false` si la vista no tiene la selección disponible o el
 * nodo no está dibujado.
 */
export function selectWorkflowNode(
  surface: CanvasSurface,
  nodeId: string,
  yaml: Yaml,
): boolean {
  const canvas = surface.canvas as CanvasSurface["canvas"] & SelectionCanvas;
  if (!canvas.nodes || typeof canvas.selectOnly !== "function") return false;
  for (const node of canvas.nodes.values()) {
    const text = cardText(node);
    if (text === undefined) continue;
    if (cardNodeId(text, yaml) !== nodeId) continue;
    canvas.selectOnly(node);
    return true;
  }
  return false;
}

export function watchCanvasSelection(
  surface: CanvasSurface,
  yaml: Yaml,
  onChange: (selection: NodeSelection) => void,
): (() => void) | undefined {
  const canvas = surface.canvas as CanvasSurface["canvas"] & SelectionCanvas;
  const update = canvas.updateSelection;
  if (typeof update !== "function") return undefined;
  const original = update;
  const own = Object.getOwnPropertyDescriptor(canvas, "updateSelection");
  let active = true;
  const wrapped = function (this: unknown, ...args: unknown[]): unknown {
    const result: unknown = original.apply(this, args);
    if (!active) return result;
    try {
      const nodes = canvas.selection ? [...canvas.selection] : [];
      onChange({ path: surface.path, nodeId: selectedWorkflowNodeId(nodes, yaml) });
    } catch {
      // Una tarjeta a medio editar no debe romper el Canvas.
    }
    return result;
  };
  try {
    Object.defineProperty(canvas, "updateSelection", {
      value: wrapped,
      writable: true,
      configurable: true,
    });
  } catch {
    return undefined;
  }
  return () => {
    active = false;
    if (canvas.updateSelection !== wrapped) return;
    try {
      if (own) Object.defineProperty(canvas, "updateSelection", own);
      else delete canvas.updateSelection;
    } catch {
      // La vista ya se ha cerrado.
    }
  };
}
