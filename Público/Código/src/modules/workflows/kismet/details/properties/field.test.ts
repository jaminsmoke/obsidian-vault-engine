// @ts-nocheck — happy-dom vs lib.dom tipados en el mismo proyecto de tsc.
import { Window } from "happy-dom";
import { describe, expect, test } from "bun:test";
import { parseWorkflowNode } from "../../nodes/parse";
import { numberControl, textControl } from "../ui/controls";
import { SectionMemory } from "../ui/state";
import type { PropertyContext } from "./context";
import { property } from "./field";
import { patchProblem } from "./patch";

const happy = new Window({ url: "https://vault.local/" });
const host = (): HTMLElement => happy.document.body.appendChild(happy.document.createElement("div"));
const tick = () => new Promise((resolve) => setTimeout(resolve, 0));
const enter = (input: HTMLElement): void => {
  input.dispatchEvent(new happy.KeyboardEvent("keydown", { key: "Enter", bubbles: true }) as unknown as Event);
};

function context(raw: Record<string, unknown>) {
  const saved: Array<Record<string, unknown>> = [];
  const value: PropertyContext = {
    node: parseWorkflowNode(raw), raw, draft: undefined, path: "a.workflow", plugin: undefined, memory: new SectionMemory(),
    lockable: [], parseYaml: (source) => Bun.YAML.parse(source), stringifyYaml: (data) => JSON.stringify(data),
    commit: async (patch) => {
      const problem = patchProblem(raw, patch);
      if (problem) throw new Error(problem);
      saved.push(patch);
    },
  };
  return { value, saved };
}

describe("property: guardado por campo (P249)", () => {
  test("Enter guarda solo ese campo; vacío borra la clave", async () => {
    const { value, saved } = context({ id: "consulta", type: "dataview", query: "LIST", origin: "Notas" });
    const { control } = property(host(), value, {
      key: "origin", control: (cell, commit) => textControl(cell, { value: "Notas", onCommit: commit }),
    });
    control.el.value = "Otra";
    enter(control.el);
    await tick();
    control.el.value = "  ";
    enter(control.el);
    await tick();
    expect(saved).toEqual([{ origin: "Otra" }, { origin: undefined }]);
  });

  test("un valor inválido sale en línea y no se guarda", async () => {
    const { value, saved } = context({ id: "consulta", type: "dataview", query: "LIST" });
    const { row, control } = property(host(), value, {
      key: "limit", control: (cell, commit) => numberControl(cell, { value: undefined, onCommit: commit }),
    });
    control.el.value = "0";
    enter(control.el);
    await tick();
    expect(saved).toEqual([]);
    expect(row.root.classList.contains("has-error")).toBe(true);
    expect(row.root.querySelector(".ve-details-prop-error").textContent).not.toBe("");
  });

  test("↩ restaura el defecto del tipo y en campos anidados conserva el resto", async () => {
    const { value, saved } = context({
      id: "lista", type: "tool", tool: "EXAMPLE_LIST", args: {}, paginate: { path: "items", pageSize: 10, maxPages: 3 },
    });
    const { row } = property(host(), value, {
      key: "paginate.pageSize", control: (cell, commit) => numberControl(cell, { value: 10, onCommit: commit }),
    });
    const reset: HTMLButtonElement | null = row.root.querySelector(".ve-details-reset");
    // Montado tras el control, dentro de la celda de valor.
    expect(reset?.previousElementSibling?.tagName).toBe("INPUT");
    expect(reset?.parentElement).toBe(row.value);
    reset?.click();
    await tick();
    expect(saved).toEqual([{ paginate: { path: "items", pageSize: 100, maxPages: 3 } }]);
  });

  test("los campos con noReset no enseñan ↩ y quedan en la lista de bloqueo", () => {
    const { value } = context({ id: "consulta", type: "dataview", query: "LIST" });
    const { row } = property(host(), value, {
      key: "query", noReset: true, control: (cell, commit) => textControl(cell, { value: "LIST", onCommit: commit }),
    });
    expect(row.root.querySelector(".ve-details-reset")).toBeNull();
    expect(value.lockable).toHaveLength(1);
  });
});
