import type { WorkflowNode } from "../../../src/modules/workspaces/workflows/nodes/types";

type Entry = { label: string; detail: string; family: number; defaults: (id: string) => Record<string, unknown> };

export const githubList = "GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER";
export const catalog: Record<WorkflowNode["type"], Entry> = {
  event: { label: "Evento", detail: "Punto de entrada", family: 0,
    defaults: () => ({ event: "manual", inputs: { dias: { type: "number", default: 30, min: 0 } } }) },
  tool: { label: "Herramienta", detail: "Acción de Composio", family: 1,
    defaults: () => ({ tool: githubList, paginate: { path: "repositories" } }) },
  for: { label: "Recorrer lista", detail: "Iteración", family: 2, defaults: () => ({}) },
  if: { label: "Condición", detail: "Ramas Sí y No", family: 2,
    defaults: () => ({ path: "pushed_at", op: "older-than-days", value: 30 }) },
  return: { label: "Devolver resultado", detail: "Salida con nombre", family: 3,
    defaults: (id) => ({ name: id }) },
  print: { label: "Mostrar resultado", detail: "Vista del resultado", family: 3,
    defaults: () => ({ format: "auto" }) },
  call: { label: "Llamar workflow", detail: "Invocación", family: 1, defaults: () => ({ workflow: "mi-workflow" }) },
  dataview: { label: "Dataview", detail: "Consulta de la bóveda", family: 1, defaults: () => ({ query: "LIST" }) },
  templater: { label: "Templater", detail: "Generación desde plantilla", family: 1,
    defaults: () => ({ template: "Plantillas/Plantilla.md" }) },
};

export const nodeTypes = Object.keys(catalog) as Array<WorkflowNode["type"]>;
