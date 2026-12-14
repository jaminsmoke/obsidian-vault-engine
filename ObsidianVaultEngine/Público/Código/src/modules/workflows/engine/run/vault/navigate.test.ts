import { describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../../core/i18n";
import { canConnectPins } from "../../../kismet/nodes/pin-compat";
import { dataPins } from "../../../kismet/nodes/node-pins";
import { parseWorkflowNode } from "../../../kismet/nodes/parse";
import type { VaultNode } from "../../../kismet/nodes/types";
import { WORKFLOW_FENCE_LANG } from "../../../shared/fence";
import { readWorkflowGraph } from "../../../kismet/document/graph";
import { runWorkflow, type WorkflowNodeState } from "../run";
import { evaluateVaultNode } from "./evaluate";
import type { VaultBrowse } from "./model";

const readPin = () => Promise.resolve(undefined);

function browse(actorPath: string, publicAccess: "deny" | "allow" = "deny"): VaultBrowse {
  return {
    actorPath,
    publicAccess,
    zones: { private: "Privado", public: "Público" },
    subvaults: [
      "Privado/Documental", "Privado/Código", "Privado/Lógica",
      "Público/Documental", "Público/Código", "Público/Lógica",
    ],
    entries: [
      { path: "Público/Lógica/nota.md", kind: "file" },
      { path: "Público/Lógica/Notas/otra.md", kind: "file" },
      { path: "Público/Lógica/Notas/dato.json", kind: "file" },
      { path: "Público/Documental/guia.md", kind: "file" },
      { path: "Privado/Lógica/secreto.md", kind: "file" },
      { path: ".obsidian/app.json", kind: "file" },
    ],
  };
}

function node(op: VaultNode["op"], extra: Partial<VaultNode> = {}): VaultNode {
  return { type: "vault", id: op, op, ...extra };
}

async function failure(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
  throw new Error("se esperaba un error");
}

describe("navegación en cascada del Vault (P261)", () => {
  test("baja de proyecto a archivo y sube otra vez, con los tipos declarados", async () => {
    const view = browse("Público/Lógica/flujo.workflow");
    expect(await evaluateVaultNode(node("get-project"), readPin, view)).toEqual({ project: "" });
    expect(await evaluateVaultNode(node("get-zones"), readPin, view)).toEqual({ zones: ["Público"] });
    expect(await evaluateVaultNode(node("get-zone", { name: "público" }), readPin, view)).toEqual({ zone: "Público" });
    const subs = await evaluateVaultNode(node("get-subvaults"), async (pin) => pin === "zone" ? "Público" : undefined, view);
    expect(subs.subvaults).toEqual(["Público/Documental", "Público/Código", "Público/Lógica"]);
    const sub = await evaluateVaultNode(
      node("get-subvault", { subvault: "logica" }), async (pin) => pin === "zone" ? "Público" : undefined, view,
    );
    expect(sub).toEqual({ subvault: "Público/Lógica" });
    const root = await evaluateVaultNode(node("get-root-folder"), async () => "Público/Lógica", view);
    expect(root).toEqual({ folder: "Público/Lógica" });
    const files = await evaluateVaultNode(node("get-files", { extension: "md" }), async () => "Público/Lógica", view);
    expect(files.files).toEqual(["Público/Lógica/nota.md"]);
    const nested = await evaluateVaultNode(
      node("get-files", { pattern: "*.md", recursive: true }), async () => "Público/Lógica", view,
    );
    expect(nested.files).toEqual(["Público/Lógica/Notas/otra.md", "Público/Lógica/nota.md"]);
    expect(await evaluateVaultNode(node("get-folders"), async () => "Público/Lógica", view)).toEqual({
      folders: ["Público/Lógica/Notas"],
    });
    const file = "Público/Lógica/Notas/otra.md";
    expect(await evaluateVaultNode(node("get-parent-folder"), async () => file, view)).toEqual({ folder: "Público/Lógica/Notas" });
    expect(await evaluateVaultNode(node("get-file-subvault"), async () => file, view)).toEqual({ subvault: "Público/Lógica" });
    expect(await evaluateVaultNode(node("get-file-zone"), async () => file, view)).toEqual({ zone: "Público" });
    expect(await evaluateVaultNode(node("find-file"), async () => file, view)).toEqual({ file });
    expect(await evaluateVaultNode(node("find-folder"), async () => "Público/Lógica/Notas", view)).toEqual({
      folder: "Público/Lógica/Notas",
    });
  });

  test("los pines solo aceptan la matriz de P256", () => {
    const zones = dataPins(node("get-zones"));
    const files = dataPins(node("get-files"));
    const parent = dataPins(node("get-parent-folder"));
    expect(zones.find((pin) => pin.key === "zones")?.type).toEqual({ name: "Array", element: "Zone" });
    expect(files.find((pin) => pin.key === "files")?.type).toEqual({ name: "Array", element: "File" });
    const fileOut = parent.find((pin) => pin.direction === "input");
    const folderOut = parent.find((pin) => pin.direction === "output");
    expect(fileOut && folderOut && canConnectPins(fileOut.type, folderOut.type)).toBe(true);
    const list = files.find((pin) => pin.key === "files");
    expect(list && fileOut && canConnectPins(list.type, fileOut.type)).toBe(false);
    expect(parseWorkflowNode({ id: "z", type: "vault", op: "get-zone", name: "Público" })).toMatchObject({ op: "get-zone", name: "Público" });
    expect(parseWorkflowNode({ id: "s", type: "vault", op: "get-subvault", subvault: "Lógica" })).toMatchObject({ subvault: "logica" });
  });

  test("un nombre o una ruta imposibles fallan con un error claro", async () => {
    setLocaleOverride("es");
    const view = browse("Público/Lógica/flujo.workflow");
    try {
      expect(await failure(evaluateVaultNode(node("get-zone", { name: "Marte" }), readPin, view))).toMatch(/Marte/);
      expect(await failure(evaluateVaultNode(node("find-file"), async () => "Público/Lógica/no-esta.md", view))).toMatch(/no es un archivo/);
      expect(await failure(evaluateVaultNode(node("find-folder"), async () => "../secreto", view))).toMatch(/fuera del proyecto/);
      expect(await failure(evaluateVaultNode(node("find-file"), async () => "/etc/passwd", view))).toMatch(/fuera del proyecto/);
      expect(await failure(evaluateVaultNode(node("find-file"), async () => ".obsidian/app.json", view))).toMatch(/fuera del proyecto/);
      expect(await failure(evaluateVaultNode(node("find-folder"), async () => "", view))).toMatch(/vacía/);
      expect(await failure(evaluateVaultNode(node("get-files"), readPin, view))).toMatch(/Carpeta/);
    } finally {
      setLocaleOverride(null);
    }
  });

  test("la regla de zona oculta lo prohibido y lo rechaza si se pide", async () => {
    setLocaleOverride("en");
    const pub = browse("Público/Lógica/flujo.workflow");
    const denied = browse("Privado/Lógica/flujo.workflow", "deny");
    const allowed = browse("Privado/Lógica/flujo.workflow", "allow");
    try {
      expect(await evaluateVaultNode(node("get-zones"), readPin, denied)).toEqual({ zones: ["Privado"] });
      expect((await evaluateVaultNode(node("get-zones"), readPin, allowed)).zones).toEqual(["Privado", "Público"]);
      const visible = await evaluateVaultNode(node("get-files", { recursive: true }), async () => "Público", pub);
      expect(visible.files).not.toContain("Privado/Lógica/secreto.md");
      expect(await failure(evaluateVaultNode(node("get-zone", { name: "Privado" }), readPin, pub))).toMatch(/cannot see/);
      expect(await failure(evaluateVaultNode(node("find-file"), async () => "Privado/Lógica/secreto.md", pub))).toMatch(/cannot see/);
      expect(await failure(evaluateVaultNode(node("get-zone", { name: "Público" }), readPin, denied))).toMatch(/cannot see/);
      expect(await evaluateVaultNode(node("find-file"), async () => "Público/Lógica/nota.md", allowed)).toEqual({
        file: "Público/Lógica/nota.md",
      });
      expect(await failure(evaluateVaultNode(node("get-zones"), readPin, browse("Notas/fuera.workflow")))).toMatch(/not inside a project zone/);
    } finally {
      setLocaleOverride(null);
    }
  });
});

describe("la cascada en una ejecución (P261)", () => {
  const card = (id: string, lines: string[]) => ({
    id: `canvas-${id}`, type: "text", text: ["```" + WORKFLOW_FENCE_LANG, `id: ${id}`, ...lines, "```"].join("\n"),
  });

  test("un nodo puro se evalúa una vez y el error queda en el nodo de ejecución", async () => {
    setLocaleOverride("es");
    let reads = 0;
    const source = browse("Público/Lógica/flujo.workflow");
    const view: VaultBrowse = {
      ...source,
      get entries() {
        reads += 1;
        return source.entries;
      },
    };
    const graph = readWorkflowGraph({
      nodes: [
        card("inicio", ["type: event", "event: manual"]),
        card("lista", ["type: vault", "op: get-files", "recursive: true", "values:", "  folder: Público/Lógica"]),
        card("uno", ["type: return", "name: uno", "label: Uno"]),
        card("dos", ["type: return", "name: dos", "label: Dos"]),
        card("buscar", ["type: vault", "op: find-file", "label: Buscar", "values:", "  path: ../fuera"]),
        card("ver", ["type: return", "name: ver", "label: Ver"]),
      ],
      edges: [
        { fromNode: "canvas-inicio", toNode: "canvas-uno" },
        { fromNode: "canvas-uno", toNode: "canvas-dos" },
        { fromNode: "canvas-lista", fromPin: "files", toNode: "canvas-uno", toPin: "data-in" },
        { fromNode: "canvas-lista", fromPin: "files", toNode: "canvas-dos", toPin: "data-in" },
      ],
    }, Bun.YAML.parse);
    const states = new Map<string, WorkflowNodeState>();
    try {
      await runWorkflow(graph, "inicio", {
        execute: () => Promise.resolve(undefined),
        update: (id, state) => { states.set(id, state); },
        vault: view,
      });
      expect(reads).toBe(2);
      expect(states.get("uno")?.status).toBe("done");
      expect(states.get("dos")?.status).toBe("done");
      const broken = readWorkflowGraph({
        nodes: [
          card("inicio", ["type: event", "event: manual"]),
          card("buscar", ["type: vault", "op: find-file", "label: Buscar", "values:", "  path: ../fuera"]),
          card("ver", ["type: print", "format: text", "label: Ver"]),
        ],
        edges: [
          { fromNode: "canvas-inicio", toNode: "canvas-ver" },
          { fromNode: "canvas-buscar", fromPin: "file", toNode: "canvas-ver", toPin: "data-in" },
        ],
      }, Bun.YAML.parse);
      const message = await failure(runWorkflow(broken, "inicio", {
        execute: () => Promise.resolve(undefined),
        update: (id, state) => { states.set(id, state); },
        vault: view,
      }));
      expect(message).toContain("Buscar");
      expect(message).toContain("fuera del proyecto");
      expect(states.get("ver")?.status).toBe("error");
    } finally {
      setLocaleOverride(null);
    }
  });
});
