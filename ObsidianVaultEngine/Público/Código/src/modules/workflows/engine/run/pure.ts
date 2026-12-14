import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkflowGraph } from "../../kismet/document/graph";
import { isCacheablePure } from "../../kismet/nodes/node-pins";
import type { WorkflowNode } from "../../kismet/nodes/types";

/** Error ya atribuido a un nodo puro: no se vuelve a envolver al subir. */
class PureError extends Error {
  override name = "PureError";
}

/** Salidas de un nodo puro, por clave de pin. */
export type PureOutputs = Readonly<Record<string, unknown>>;

/**
 * Calcula las salidas de un nodo puro. `read` resuelve una entrada de datos
 * del propio nodo (su cable, evaluado a demanda).
 */
export type PureCompute = (node: WorkflowNode, read: (pin: string) => Promise<unknown>) => PureOutputs | Promise<PureOutputs>;

export type PureEvaluator = {
  /** Valor del pin `pin` del nodo puro `id`, pedido por el nodo `consumer`. */
  read: (id: string, pin: string, consumer: string) => Promise<unknown>;
  /** Vacía la caché: cada pasada de un ForEach recalcula lo que depende del elemento (P260). */
  reset: () => void;
};

type PureOptions = {
  graph: WorkflowGraph;
  compute: PureCompute;
  /** Resuelve la entrada `pin` del nodo `id` siguiendo su cable de datos. */
  input: (id: string, pin: string) => Promise<unknown>;
  /** El nodo puro se evaluó (para marcarlo como hecho en la ejecución). */
  evaluated: (id: string, outputs: PureOutputs) => void;
  /** ¿Se puede reutilizar el resultado en la misma ejecución? Por defecto, lo que declare la familia. */
  cacheable?: (node: WorkflowNode) => boolean;
};

/**
 * Evaluación a demanda de nodos puros (P256). No tienen flujo: se calculan
 * cuando un nodo de ejecución (u otro puro) lee una de sus salidas. Cada
 * ejecución tiene su caché; los nodos `cacheable: false` (p. ej. `Get`, que
 * lee estado mutable) se recalculan en cada lectura. Detecta bucles entre
 * nodos puros y atribuye los errores al nodo que pidió el dato.
 */
export function createPureEvaluator(options: PureOptions): PureEvaluator {
  const cache = new Map<string, PureOutputs>();
  const active = new Set<string>();
  const cacheable = options.cacheable ?? isCacheablePure;

  async function outputs(id: string, consumer: string): Promise<PureOutputs> {
    const cached = cache.get(id);
    if (cached) return cached;
    const node = options.graph.nodes.get(id);
    if (!node) throw new Error(t("wfe.nodeMissing", { id }));
    if (active.has(id)) throw new Error(t("wfe.pureCycle", { id: consumer }));
    active.add(id);
    try {
      const result = await options.compute(node, (pin) => options.input(id, pin));
      if (cacheable(node)) cache.set(id, result);
      options.evaluated(id, result);
      return result;
    } catch (error) {
      if (error instanceof PureError) throw error;
      throw new PureError(t("wfe.pureFailed", { source: node.label ?? node.id, message: errorMessage(error) }));
    } finally {
      active.delete(id);
    }
  }

  return {
    async read(id, pin, consumer) {
      return (await outputs(id, consumer))[pin];
    },
    reset() {
      cache.clear();
    },
  };
}
