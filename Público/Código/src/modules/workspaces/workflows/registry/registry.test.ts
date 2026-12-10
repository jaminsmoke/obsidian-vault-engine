import { expect, test } from "bun:test";
import { WorkflowRegistry } from "./registry";

const root = "Público/Lógica/Workspaces/Familia/Piloto";
const manifest = { path: `${root}/workspace.json`, extension: "json", raw: "{}" };

function workflow(path: string, id: string, config: Record<string, unknown> = {}) {
  const event = { type: "event", event: "custom", id: "inicio", workflow: id, name: id, ...config };
  return {
    path,
    extension: path.endsWith(".canvas") ? "canvas" : "workflow",
    raw: JSON.stringify({ nodes: [{ id: "card", type: "text", text: `\`\`\`ve-workflow\n${JSON.stringify(event)}\n\`\`\`` }] }),
  };
}

test("reutiliza el inventario y solo relee workflows que han cambiado", async () => {
  const first = workflow(`${root}/Primero.workflow`, "primero");
  const second = workflow(`${root}/Segunda.canvas`, "segundo", { type: "start", event: undefined });
  const reads: string[] = [];
  let enumerations = 0;
  const registry = new WorkflowRegistry({
    getFiles: () => { enumerations += 1; return [manifest, first, second]; },
    cachedRead: (file) => { reads.push(file.path); return Promise.resolve(file.raw); },
  }, (source) => JSON.parse(source) as unknown);
  expect((await registry.lookup(false)).listWorkflows()).toEqual([]);
  const lookups = await Promise.all(Array.from({ length: 10 }, () => registry.lookup(true)));
  expect(new Set(lookups).size).toBe(1);
  expect(lookups[0].locateWorkflow("segundo").kind).toBe("manual");
  expect(enumerations).toBe(1);
  expect(reads).toEqual([first.path, second.path]);

  // Edición, baja y alta de manifiesto, y traslado de un archivo.
  registry.change(workflow(first.path, "actualizado"));
  registry.remove(manifest.path);
  expect((await registry.lookup(true)).listWorkflows()).toEqual([]);
  registry.change(manifest);
  expect((await registry.lookup(true)).locateCustomEvent("actualizado").path).toBe(first.path);
  expect(reads).toEqual([first.path, second.path, first.path]);
  registry.remove(second.path);
  const renamed = workflow(`${root}/Nueva.canvas`, "segundo", { type: "start", event: undefined });
  registry.change(renamed);
  expect((await registry.lookup(true)).locateWorkflow("segundo").path).toBe(renamed.path);
  registry.remove(root);
  expect((await registry.lookup(true)).listWorkflows()).toEqual([]);
  expect(enumerations).toBe(1);
});

test("un conflicto custom muestra sus rutas sin bloquear otros nombres ni invalidar formatos legados", async () => {
  const first = workflow(`${root}/Uno.workflow`, "primero", { name: "repetido" });
  const second = workflow(`${root}/Dos.workflow`, "segundo", { name: "repetido" });
  const valid = workflow(`${root}/Correcto.workflow`, "correcto");
  const invalid = workflow(`${root}/Invalido.workflow`, "alias", { name: "No es válido" });
  const registry = new WorkflowRegistry({
    getFiles: () => [manifest, first, second, valid, invalid],
    cachedRead: (file) => Promise.resolve(file.raw),
  }, (source) => JSON.parse(source) as unknown);
  const lookup = await registry.lookup(true);
  const { events, conflicts } = lookup.listCustomEvents();
  expect(events).toEqual([lookup.locateCustomEvent("correcto")]);
  expect(conflicts).toHaveLength(1);
  expect(conflicts[0]).toContain(first.path);
  expect(() => lookup.locateCustomEvent("repetido")).toThrow(second.path);
  expect(() => lookup.locateWorkflow("alias")).toThrow();
});

test("lista eventos file-open con match (P155)", async () => {
  const open = workflow(`${root}/Abrir.workflow`, "al-abrir", {
    event: "file-open", name: undefined, match: "Notas/**",
  });
  const manual = workflow(`${root}/Manual.workflow`, "manual");
  const registry = new WorkflowRegistry({
    getFiles: () => [manifest, open, manual],
    cachedRead: (file) => Promise.resolve(file.raw),
  }, (source) => JSON.parse(source) as unknown);
  const lookup = await registry.lookup(true);
  expect(lookup.listFileOpenEvents()).toEqual([{
    workflow: "al-abrir",
    event: "inicio",
    path: open.path,
    kind: "file-open",
    name: undefined,
    match: "Notas/**",
  }]);
});
