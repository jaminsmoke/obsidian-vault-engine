import { isWorkflowPath } from "../document/format";

/**
 * Solo los `.workflow` se editan con el panel Details (P240). Los `.canvas`
 * antiguos se siguen leyendo y ejecutando, pero ya no se editan desde aquí.
 */
export function isWorkflowGraphPath(path: string): boolean {
  return isWorkflowPath(path);
}

export type DetailsOpenState = {
  /** Ajuste «Mostrar los detalles con el workflow». */
  enabled: boolean;
  /** Archivo activo, si lo hay. */
  path?: string;
  /** Workflow que el panel Details muestra ahora. */
  current?: string;
  /** Hay una pestaña Details abierta. */
  open: boolean;
  /** Workflows cuya pestaña cerró el usuario en esta sesión. */
  dismissed: ReadonlySet<string>;
};

/**
 * Decide si toca enseñar la pestaña Details al cambiar de hoja.
 *
 * No abre nada si el ajuste está apagado, si el archivo no es un workflow, si
 * el usuario cerró esa pestaña o si ya muestra ese mismo workflow.
 */
export function shouldShowDetails(state: DetailsOpenState): boolean {
  if (!state.enabled || !state.path) return false;
  if (!isWorkflowGraphPath(state.path)) return false;
  if (state.dismissed.has(state.path)) return false;
  return !(state.open && state.current === state.path);
}
