import { WORKSPACES_ROOT } from "../../../packages/manifest/format";
import { isCanvasPath, isWorkflowPath } from "../../document/format";

/** Un `.workflow` siempre; un `.canvas` solo dentro de las carpetas de workflows. */
const GRAPH_ROOTS = ["Workflows/", `${WORKSPACES_ROOT}/`];

export function isWorkflowGraphPath(path: string): boolean {
  if (isWorkflowPath(path)) return true;
  return isCanvasPath(path) && GRAPH_ROOTS.some((root) => path.startsWith(root));
}

export type InspectorOpenState = {
  /** Ajuste «Abrir el inspector con el workflow». */
  enabled: boolean;
  /** Archivo activo, si lo hay. */
  path?: string;
  /** Workflow que el inspector muestra ahora. */
  current?: string;
  /** Hay una pestaña del inspector abierta. */
  open: boolean;
  /** Workflows cuya pestaña cerró el usuario en esta sesión. */
  dismissed: ReadonlySet<string>;
};

/**
 * Decide si toca enseñar la pestaña del inspector al cambiar de hoja.
 *
 * No abre nada si el ajuste está apagado, si el archivo no es un workflow, si
 * el usuario cerró esa pestaña o si ya muestra ese mismo workflow.
 */
export function shouldShowInspector(state: InspectorOpenState): boolean {
  if (!state.enabled || !state.path) return false;
  if (!isWorkflowGraphPath(state.path)) return false;
  if (state.dismissed.has(state.path)) return false;
  return !(state.open && state.current === state.path);
}
