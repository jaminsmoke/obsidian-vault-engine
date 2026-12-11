import { describe, expect, test } from "bun:test";
import { isWorkflowPath } from "../document/format";
import { shouldShowDetails, type DetailsOpenState } from "./open-policy";

const LOGICA = "Público/Lógica";

const state = (patch: Partial<DetailsOpenState> = {}): DetailsOpenState => ({
  enabled: true,
  path: `${LOGICA}/GitHub/Repositories List/Flujo.workflow`,
  current: undefined,
  open: false,
  dismissed: new Set<string>(),
  ...patch,
});

describe("isWorkflowPath (qué abre Details)", () => {
  test("acepta un .workflow en cualquier carpeta", () => {
    expect(isWorkflowPath("Notas/Prueba.workflow")).toBe(true);
  });

  test("ignora los .canvas aunque estén dentro de Lógica (P240)", () => {
    expect(isWorkflowPath(`${LOGICA}/Dataview/Flujo.canvas`)).toBe(false);
    expect(isWorkflowPath("Privado/Lógica/Secreto.canvas")).toBe(false);
  });

  test("ignora un .canvas suelto y las notas", () => {
    expect(isWorkflowPath("Revisión de marcos.canvas")).toBe(false);
    expect(isWorkflowPath("Paneles/Informe.md")).toBe(false);
    expect(isWorkflowPath("Workflows/GitHub/Flujo.canvas")).toBe(false);
  });
});

describe("shouldShowDetails", () => {
  test("enseña la pestaña al abrir un workflow", () => {
    expect(shouldShowDetails(state())).toBe(true);
  });

  test("no hace nada con el ajuste apagado o sin archivo", () => {
    expect(shouldShowDetails(state({ enabled: false }))).toBe(false);
    expect(shouldShowDetails(state({ path: undefined }))).toBe(false);
  });

  test("no reabre un workflow que el usuario cerró", () => {
    const path = `${LOGICA}/GitHub/Repositories List/Flujo.workflow`;
    expect(shouldShowDetails(state({ dismissed: new Set([path]) }))).toBe(false);
  });

  test("no repite si ya muestra ese mismo workflow", () => {
    const path = `${LOGICA}/GitHub/Repositories List/Flujo.workflow`;
    expect(shouldShowDetails(state({ open: true, current: path }))).toBe(false);
  });

  test("cambia de workflow con la pestaña abierta", () => {
    expect(shouldShowDetails(state({
      open: true,
      current: `${LOGICA}/Otro/Flujo.workflow`,
    }))).toBe(true);
  });
});
