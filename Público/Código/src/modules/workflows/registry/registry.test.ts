import { expect, test } from "bun:test";
import { WorkflowRegistry } from "./registry";

const root = "Público/Lógica";

function workflow(path: string, id: string, config: Record<string, unknown> = {}) {
  const event = { type: "event", event: "custom", id: "inicio", workflow: id, name: id, ...config };
  return {
    path,
    extension: path.endsWith(".canvas") ? "canvas" : "workflow",
    raw: JSON.stringify({ nodes: [{ id: "card", type: "text", text: `\`\`\`ve-workflow\n${JSON.stringify(event)}\n\`\`\`` }] }),
  };
}

test("indexa workflows bajo Lógica sin manifiesto", async () => {
  const first = workflow(`${root}/Primero.workflow`, "primero");
  const nested = workflow(`${root}/GitHub/Lista.workflow`, "lista");
  const privateWf = workflow("Privado/Lógica/Secreto.workflow", "secreto");
  const outside = workflow("Público/Documental/Otro.workflow", "otro");
  const reads: string[] = [];
  let enumerations = 0;
  const registry = new WorkflowRegistry({
    getFiles: () => { enumerations += 1; return [first, nested, privateWf, outside]; },
    cachedRead: (file) => { reads.push(file.path); return Promise.resolve(file.raw); },
  }, (source) => JSON.parse(source) as unknown);
  expect((await registry.lookup(false)).listWorkflows()).toEqual([]);
  const lookup = await registry.lookup(true);
  expect(lookup.locateWorkflow("primero").path).toBe(first.path);
  expect(lookup.locateWorkflow("lista").path).toBe(nested.path);
  expect(lookup.locateWorkflow("secreto").path).toBe(privateWf.path);
  expect(() => lookup.locateWorkflow("otro")).toThrow();
  expect(enumerations).toBe(1);
  expect(reads.sort()).toEqual([first.path, nested.path, privateWf.path].sort());

  registry.change(workflow(first.path, "actualizado"));
  expect((await registry.lookup(true)).locateCustomEvent("actualizado").path).toBe(first.path);
  registry.remove(nested.path);
  const after = await registry.lookup(true);
  expect(() => after.locateWorkflow("lista")).toThrow();
});
