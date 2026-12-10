import { t } from "../../../../core/i18n";

/** Un workflow en la pila de llamadas: su Canvas + nodo de inicio, y el nombre que se muestra. */
export type CallFrame = { key: string; name: string };

/** Workflows encadenados que admite una ejecución, contando el raíz. */
export const maxCallDepth = 3;

/**
 * Valida una llamada antes de ejecutarla y devuelve la pila con el nuevo marco.
 * Falla si el workflow ya está en la pila (ciclo) o si la cadena es demasiado larga,
 * siempre con el camino completo para que se vea dónde se rompe.
 */
export function enterCall(stack: CallFrame[], frame: CallFrame): CallFrame[] {
  const index = stack.findIndex((item) => item.key === frame.key);
  if (index >= 0) {
    const path = [...stack.slice(index), frame].map((item) => item.name).join(" → ");
    throw new Error(t("wfe.circularCall", { path }));
  }
  if (stack.length >= maxCallDepth) {
    const path = [...stack, frame].map((item) => item.name).join(" → ");
    throw new Error(t("wfe.callDepth", { max: maxCallDepth, path }));
  }
  return [...stack, frame];
}
