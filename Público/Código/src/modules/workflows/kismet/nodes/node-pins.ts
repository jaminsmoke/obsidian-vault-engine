import { t } from "../../../../core/i18n";
import { dataSpec, type DataPinDecl, type DataPinKey } from "./families/data/ops";
import { nodeLibrary } from "./library";
import { pinType, type PinType } from "./pin-types";
import type { WorkflowNode } from "./types";

/** Puerto de flujo al que pertenece un pin de salida de datos. */
export type DataPort = "next" | "true" | "false";

/** Pin de datos de un nodo (P256): clave estable, fila del cuerpo y tipo. */
export type DataPin = {
  key: string;
  label: string;
  direction: "input" | "output";
  type: PinType;
  row: number;
  /** Salida de datos de un puerto de flujo (`data-next`, `data-true`, `data-false`). */
  port?: DataPort;
};

/** Lo que el nodo no sabe por sí mismo: tipos de variables y si recibe o produce lista. */
export type DataPinContext = {
  variables?: Readonly<Record<string, PinType>>;
  listInput?: boolean;
  listOutput?: boolean;
};

/** Entrada de datos genérica: si tiene cable, sustituye al dato implícito del flujo. */
export const DATA_INPUT = "data-in";

/** Clave de la salida de datos de un puerto de flujo. */
export function dataOutputKey(port: DataPort): string {
  return `data-${port}`;
}

export function isPureNode(node: WorkflowNode): boolean {
  return Boolean(nodeLibrary[node.type].pure);
}

/** ¿Se reutiliza su resultado en la misma ejecución? `Now` y `Get` se recalculan. */
export function isCacheablePure(node: WorkflowNode): boolean {
  if (node.type === "data") return dataSpec(node.op).cacheable !== false;
  return Boolean(nodeLibrary[node.type].pure?.cacheable);
}

/** Etiqueta de un pin de Datos: el nombre del campo o `wf.data.pin.<key>`. */
export function dataPinLabel(pin: DataPinDecl): string {
  return pin.label ?? t(`wf.data.pin.${pin.key as DataPinKey}`);
}

const any = pinType("Any");
const list = pinType("Array");

function flowData(listy: boolean | undefined): { label: string; type: PinType } {
  return listy ? { label: t("wf.editor.list"), type: list } : { label: t("wf.pin.data"), type: any };
}

/**
 * Pines de datos de un nodo, en la fila que ocupan en el cuerpo. La fila 0
 * es la del flujo (`in` / `next`); las salidas `true`/`false` del `if` van en
 * las filas 0 y 2. Los nodos puros no tienen flujo y empiezan en la fila 0.
 */
export function dataPins(node: WorkflowNode, context: DataPinContext = {}): DataPin[] {
  const pins: DataPin[] = [];
  const variable = (name: string) => context.variables?.[name] ?? any;
  if (isPureNode(node)) {
    if (node.type === "get") {
      pins.push({ key: "value", label: node.name, direction: "output", type: variable(node.name), row: 0 });
    }
    if (node.type === "data") {
      // Puros de Datos (P258): entradas a la izquierda y salidas a la derecha, desde la fila 0.
      const spec = dataSpec(node.op);
      spec.inputs(node).forEach((pin, row) => pins.push({ key: pin.key, label: dataPinLabel(pin), direction: "input", type: pin.type, row }));
      spec.outputs(node).forEach((pin, row) => pins.push({ key: pin.key, label: dataPinLabel(pin), direction: "output", type: pin.type, row }));
    }
    return pins;
  }
  if (node.type !== "event") {
    const input = flowData(context.listInput);
    pins.push({ key: DATA_INPUT, label: input.label, direction: "input", type: input.type, row: 1 });
  }
  const output = flowData(context.listOutput);
  switch (node.type) {
    case "print":
      break;
    case "set": {
      // Entrada `value` con el tipo de la variable (P257); la salida sigue siendo el valor guardado.
      const type = variable(node.name);
      pins.push({ key: "value", label: t("wf.pin.setValue"), direction: "input", type, row: 2 });
      pins.push({ key: dataOutputKey("next"), label: node.name, direction: "output", type, row: 1, port: "next" });
      break;
    }
    case "if":
      pins.push({ key: dataOutputKey("true"), label: output.label, direction: "output", type: output.type, row: 1, port: "true" });
      pins.push({ key: dataOutputKey("false"), label: output.label, direction: "output", type: output.type, row: 3, port: "false" });
      if (node.op !== "exists") {
        pins.push({ key: "threshold", label: t("wf.editor.value"), direction: "input", type: pinType("Number"), row: 3 });
      }
      break;
    default:
      pins.push({ key: dataOutputKey("next"), label: output.label, direction: "output", type: output.type, row: 1, port: "next" });
  }
  return pins;
}
