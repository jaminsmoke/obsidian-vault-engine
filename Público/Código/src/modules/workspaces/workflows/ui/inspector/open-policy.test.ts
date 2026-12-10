import { describe, expect, test } from "bun:test";
import { WORKSPACES_ROOT } from "../../../packages/manifest/format";
import { isWorkflowGraphPath, shouldShowInspector, type InspectorOpenState } from "./open-policy";

const WS = WORKSPACES_ROOT;

const state = (patch: Partial<InspectorOpenState> = {}): InspectorOpenState => ({
  enabled: true,
  path: `${WS}/GitHub/Repositories List/Flujo.workflow`,
  current: undefined,
  open: false,
  dismissed: new Set<string>(),
  ...patch,
});

describe("isWorkflowGraphPath", () => {
  test("acepta un .workflow en cualquier carpeta", () => {
    expect(isWorkflowGraphPath("Notas/Prueba.workflow")).toBe(true);
  });

  test("acepta un .canvas dentro de Workflows o Workspaces", () => {
    expect(isWorkflowGraphPath("Workflows/GitHub/Archivados/Flujo.canvas")).toBe(true);
    expect(isWorkflowGraphPath(`${WS}/Dataview/Flujo.canvas`)).toBe(true);
  });

  test("ignora un .canvas suelto y las notas", () => {
    expect(isWorkflowGraphPath("Revisión de marcos.canvas")).toBe(false);
    expect(isWorkflowGraphPath("Paneles/Informe.md")).toBe(false);
  });
});

describe("shouldShowInspector", () => {
  test("enseña la pestaña al abrir un workflow", () => {
    expect(shouldShowInspector(state())).toBe(true);
  });

  test("no hace nada con el ajuste apagado o sin archivo", () => {
    expect(shouldShowInspector(state({ enabled: false }))).toBe(false);
    expect(shouldShowInspector(state({ path: undefined }))).toBe(false);
  });

  test("no reabre un workflow que el usuario cerró", () => {
    const path = `${WS}/GitHub/Repositories List/Flujo.workflow`;
    expect(shouldShowInspector(state({ dismissed: new Set([path]) }))).toBe(false);
  });

  test("no repite si ya muestra ese mismo workflow", () => {
    const path = `${WS}/GitHub/Repositories List/Flujo.workflow`;
    expect(shouldShowInspector(state({ open: true, current: path }))).toBe(false);
  });

  test("cambia de workflow con la pestaña abierta", () => {
    expect(shouldShowInspector(state({
      open: true,
      current: "Workflows/GitHub/Archivados/Flujo.workflow",
    }))).toBe(true);
  });
});
