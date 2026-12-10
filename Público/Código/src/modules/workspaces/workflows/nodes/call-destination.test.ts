import { describe, expect, test } from "bun:test";
import type { ToolNode, WorkflowNode } from "./types";
import { destinationPatch } from "./call-destination";
import { callDestinationList, isCallNode } from "./call-presentation";

const tool: ToolNode = {
  id: "leer", label: "Leer repos", type: "tool", tool: "GITHUB_LIST_REPOSITORIES",
  args: { owner: "acme" }, paginate: { path: "items", pageSize: 100, maxPages: 2 },
};

describe("familia Llamada", () => {
  test("reúne los cuatro destinos y deja fuera el resto", () => {
    expect(callDestinationList).toEqual(["tool", "call", "dataview", "templater"]);
    const nodes: WorkflowNode[] = [
      { id: "herramienta", type: "tool", tool: "GITHUB_GET_PROFILE", args: {} },
      { id: "llamar", type: "call", workflow: "github.repositorios" },
      { id: "consulta", type: "dataview", query: "LIST" },
      { id: "plantilla", type: "templater", template: "Plantillas/Nota.md" },
    ];
    for (const node of nodes) expect(isCallNode(node)).toBe(true);
    expect(isCallNode({ id: "condicion", type: "if", op: "exists" })).toBe(false);
  });
});

describe("cambio de destino", () => {
  test("Dataview borra los campos de la herramienta y deja una consulta válida", () => {
    const patch = destinationPatch(tool, "dataview");
    expect(patch.type).toBe("dataview");
    expect(patch.query).toBe("LIST");
    expect(patch.tool).toBeUndefined();
    expect(patch.args).toBeUndefined();
    expect(patch.paginate).toBeUndefined();
    expect(patch.account).toBeUndefined();
  });

  test("Templater parte de una plantilla y borra salidas y consultas", () => {
    const patch = destinationPatch(tool, "templater");
    expect(patch.type).toBe("templater");
    expect(patch.template).toBe("Plantillas/Nota.md");
    expect(patch.query).toBeUndefined();
    expect(patch.workflow).toBeUndefined();
    expect(patch.output).toBeUndefined();
    expect(patch.open).toBeUndefined();
  });

  test("Workflow exige un identificador y conserva el nombre para el parche", () => {
    expect(() => destinationPatch(tool, "call")).toThrow();
    const patch = destinationPatch(tool, "call", { workflow: "github.repositorios" });
    expect(patch).toMatchObject({ type: "call", workflow: "github.repositorios", with: {} });
    expect(patch.tool).toBeUndefined();
    expect(patch.label).toBeUndefined();
  });

  test("Herramienta exige un slug válido", () => {
    expect(() => destinationPatch(tool, "tool")).toThrow();
    const patch = destinationPatch(tool, "tool", { tool: "GITHUB_GET_PROFILE" });
    expect(patch).toMatchObject({ type: "tool", tool: "GITHUB_GET_PROFILE", args: {} });
    expect(patch.paginate).toBeUndefined();
  });
});
