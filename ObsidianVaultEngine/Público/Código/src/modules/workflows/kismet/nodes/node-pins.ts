import { t } from "../../../../core/i18n";
import { composioInputPins, toolOutputFields, toolOutputType } from "./families/call/composio-pins";
import type { JsonSchema } from "../../../../integrations/others/composio/client";
import { dataSpec, type DataPinDecl, type DataPinKey } from "./families/data/ops";
import { vaultPinLabel } from "./families/vault";
import { vaultSpec } from "./families/vault/ops";
import { nodeLibrary } from "./library";
import { providerNodeFor } from "./providers/registry";
import { pinType, type PinType } from "./pin-types";
import type { WorkflowNode } from "./types";
import { isForEach, type WorkflowPort } from "./flow-ports";

/** Puerto de flujo al que pertenece un pin de salida de datos. */
export type DataPort = WorkflowPort;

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
  /** Esquema de la acción de Composio, si el catálogo lo tiene (P264). */
  toolSchema?: JsonSchema;
  /** Contrato de salida de la acción, si la API lo publica (P268). */
  toolOutputSchema?: JsonSchema;
};

/** Entrada de datos genérica: si tiene cable, sustituye al dato implícito del flujo. */
export const DATA_INPUT = "data-in";

/** Clave de la salida de datos de un puerto de flujo. */
export function dataOutputKey(port: DataPort): string {
  return `data-${port}`;
}

export function isPureNode(node: WorkflowNode): boolean {
  // Dataview se declara puro (solo lee) pero los grafos existentes lo encadenan
  // por flujo. Quitar el flujo rompería esos workflows (P263).
  if (node.type === "dataview") return false;
  if (node.type === "vault") return vaultSpec(node.op).pure;
  return Boolean(nodeLibrary[node.type].pure);
}

/** ¿Se reutiliza su resultado en la misma ejecución? `Now` y `Get` se recalculan. */
export function isCacheablePure(node: WorkflowNode): boolean {
  if (node.type === "data") return dataSpec(node.op).cacheable !== false;
  if (node.type === "vault") return vaultSpec(node.op).pure;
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
      // Compartida (P271): el tipo no se declara, sale como `Any`.
      const type = node.shared ? pinType("Any") : variable(node.name);
      pins.push({ key: "value", label: node.name, direction: "output", type, row: 0 });
    }
    if (node.type === "account") {
      pins.push({ key: "account", label: t("wf.composio.pin.account"), direction: "output", type: pinType("Account"), row: 0 });
    }
    if (node.type === "data") {
      // Puros de Datos (P258): entradas a la izquierda y salidas a la derecha, desde la fila 0.
      const spec = dataSpec(node.op);
      spec.inputs(node).forEach((pin, row) => pins.push({ key: pin.key, label: dataPinLabel(pin), direction: "input", type: pin.type, row }));
      spec.outputs(node).forEach((pin, row) => pins.push({ key: pin.key, label: dataPinLabel(pin), direction: "output", type: pin.type, row }));
    }
    if (node.type === "vault") {
      const spec = vaultSpec(node.op);
      spec.inputs(node).forEach((pin, row) => pins.push({ key: pin.key, label: vaultPinLabel(pin), direction: "input", type: pin.type, row }));
      spec.outputs(node).forEach((pin, row) => pins.push({ key: pin.key, label: vaultPinLabel(pin), direction: "output", type: pin.type, row }));
    }
    return pins;
  }
  if (node.type === "break" || node.type === "continue") return pins;
  if (node.type === "for" && isForEach(node)) {
    // ForEach explícito (P260): entra `Array<T>`; el cuerpo da `T` elemento y `Number` índice.
    const element = node.element ?? any;
    const array = element.name === "Any" ? list : pinType("Array", element.name === "Array" ? undefined : element.name);
    pins.push({ key: "list", label: t("wf.pin.list"), direction: "input", type: array, row: 1 });
    pins.push({ key: "item", label: t("wf.pin.item"), direction: "output", type: element, row: 1, port: "body" });
    pins.push({ key: "index", label: t("wf.pin.index"), direction: "output", type: pinType("Number"), row: 2, port: "body" });
    return pins;
  }
  if (node.type !== "event") {
    const input = flowData(context.listInput);
    pins.push({ key: DATA_INPUT, label: input.label, direction: "input", type: input.type, row: 1 });
  }
  const output = flowData(context.listOutput);
  // Run Workflow (P262): el pin opcional sustituye al id escrito cuando hay cable.
  if (node.type === "call") {
    pins.push({ key: "workflow", label: t("wf.vault.pin.workflow"), direction: "input", type: pinType("Workflow"), row: 2 });
  }
  switch (node.type) {
    case "vault": {
      let row = 2;
      for (const pin of vaultSpec(node.op).inputs(node)) {
        pins.push({ key: pin.key, label: vaultPinLabel(pin), direction: "input", type: pin.type, row: row++ });
      }
      for (const pin of vaultSpec(node.op).outputs(node)) {
        pins.push({ key: pin.key, label: vaultPinLabel(pin), direction: "output", type: pin.type, row: row++ });
      }
      pins.push({ key: dataOutputKey("next"), label: output.label, direction: "output", type: output.type, row: 1, port: "next" });
      break;
    }
    case "tool": {
      let row = 2;
      pins.push({ key: "account", label: t("wf.composio.pin.account"), direction: "input", type: pinType("Account"), row: row++ });
      for (const pin of composioInputPins(context.toolSchema, node.promoted)) {
        pins.push({ key: pin.key, label: pin.key, direction: "input", type: pin.type, row: row++ });
      }
      pins.push({ key: "success", label: t("wf.composio.pin.success"), direction: "output", type: pinType("Boolean"), row: 2 });
      const outType = toolOutputType(Boolean(node.paginate), context.toolOutputSchema, node.output);
      pins.push({ key: "result", label: t("wf.composio.pin.result"), direction: "output", type: outType, row: 3 });
      // Campos del contrato como salidas propias (P268); un tipo escrito manda.
      let fieldRow = 4;
      if (!node.output || node.output === "Object") {
        for (const field of toolOutputFields(context.toolOutputSchema, Boolean(node.paginate))) {
          pins.push({ key: `result.${field.key}`, label: field.key, direction: "output", type: field.type, row: fieldRow++ });
        }
      }
      // `data-next` sigue siendo el dato de flujo (Any/Array) para no romper cables antiguos.
      pins.push({ key: dataOutputKey("next"), label: output.label, direction: "output", type: output.type, row: 1, port: "next" });
      break;
    }
    case "provider": {
      // P272: pines que declara el proveedor, con la salida de flujo al final.
      let row = 2;
      for (const pin of providerNodeFor(node.provider, node.op)?.pins?.(node) ?? []) {
        pins.push({ key: pin.key, label: pin.label, direction: pin.direction, type: pin.type, row: row++ });
      }
      pins.push({ key: dataOutputKey("next"), label: output.label, direction: "output", type: output.type, row: 1, port: "next" });
      break;
    }
    case "print":
    case "sequence":
      break;
    case "notice":
      pins.push({ key: "message", label: t("wf.pin.noticeMessage"), direction: "input", type: pinType("String"), row: 2 });
      pins.push({ key: dataOutputKey("next"), label: output.label, direction: "output", type: output.type, row: 1, port: "next" });
      break;
    case "switch":
      pins.push({ key: "value", label: t("wf.pin.switchValue"), direction: "input", type: pinType("String"), row: 2 });
      break;
    case "try":
      pins.push({ key: "error", label: t("wf.pin.errorMessage"), direction: "output", type: pinType("String"), row: 2, port: "catch" });
      break;
    case "delay":
      pins.push({ key: "ms", label: t("wf.pin.delayMs"), direction: "input", type: pinType("Number"), row: 2 });
      pins.push({ key: dataOutputKey("next"), label: output.label, direction: "output", type: output.type, row: 1, port: "next" });
      break;
    case "set": {
      // Entrada `value` con el tipo de la variable (P257); la salida sigue siendo el valor guardado.
      const type = node.shared ? pinType("Any") : variable(node.name);
      pins.push({ key: "value", label: t("wf.pin.setValue"), direction: "input", type, row: 2 });
      pins.push({ key: dataOutputKey("next"), label: node.name, direction: "output", type, row: 1, port: "next" });
      break;
    }
    case "if":
      pins.push({ key: dataOutputKey("true"), label: output.label, direction: "output", type: output.type, row: 1, port: "true" });
      pins.push({ key: dataOutputKey("false"), label: output.label, direction: "output", type: output.type, row: 3, port: "false" });
      // P260: con un `Boolean` conectado, el pin decide la rama.
      pins.push({ key: "condition", label: t("wf.pin.condition"), direction: "input", type: pinType("Boolean"), row: 2 });
      if (node.op !== "exists") {
        pins.push({ key: "threshold", label: t("wf.editor.value"), direction: "input", type: pinType("Number"), row: 3 });
      }
      break;
    default:
      pins.push({ key: dataOutputKey("next"), label: output.label, direction: "output", type: output.type, row: 1, port: "next" });
  }
  return pins;
}
