import { describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../../core/i18n";
import { readWorkflowGraph } from "../../../kismet/document/graph";
import { dataPins } from "../../../kismet/nodes/node-pins";
import type { VaultNode } from "../../../kismet/nodes/types";
import { WORKFLOW_FENCE_LANG } from "../../../shared/fence";
import { runWorkflow } from "../run";
import { evaluateVaultNode } from "./evaluate";
import type { VaultBrowse } from "./model";

function workflowSource(id: string, second?: string): string {
  const card = (workflow: string, nodeId: string) => ({
    id: nodeId, type: "text",
    text: ["```" + WORKFLOW_FENCE_LANG, `id: ${nodeId}`, "type: event", "event: manual", `workflow: ${workflow}`, "```"].join("\n"),
  });
  return JSON.stringify({
    nodes: second ? [card(id, "inicio"), card(second, "otro")] : [card(id, "inicio")],
  });
}

const texts: Record<string, string> = {
  "Público/Lógica/nota.md": "---\ntitle: Hola\ncount: 2\nok: true\ntags:\n  - a\n  - b\n---\nCuerpo\n",
  "Público/Lógica/vacio.md": "sin frontmatter\n",
  "Público/Lógica/demo.workflow": workflowSource("demo.flujo"),
  "Público/Lógica/doble.workflow": workflowSource("uno.flujo", "dos.flujo"),
  "Público/Lógica/sin-id.workflow": JSON.stringify({
    nodes: [{ id: "c", type: "text", text: "```" + WORKFLOW_FENCE_LANG + "\nid: inicio\ntype: event\nevent: manual\n```" }],
  }),
  "Público/Documental/otro.workflow": workflowSource("otro.flujo"),
  "Privado/Lógica/secreto.workflow": workflowSource("secreto.flujo"),
};

function view(): VaultBrowse {
  const entries = Object.keys(texts).map((path) => ({ path, kind: "file" as const }));
  return {
    actorPath: "Público/Lógica/flujo.workflow",
    publicAccess: "deny",
    zones: { private: "Privado", public: "Público" },
    subvaults: ["Público/Lógica", "Público/Documental", "Privado/Lógica"],
    entries,
    read: (path) => Promise.resolve(texts[path] ?? ""),
    parseYaml: (source) => Bun.YAML.parse(source),
  };
}

const node = (op: VaultNode["op"]): VaultNode => ({ type: "vault", id: op, op });

async function failure(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
  throw new Error("se esperaba un error");
}

describe("lectura de archivos y workflows (P262)", () => {
  test("lee contenido y frontmatter, con y sin clave", async () => {
    const browse = view();
    const text = await evaluateVaultNode(node("read-file"), async () => "Público/Lógica/nota.md", browse);
    expect(text.content).toContain("Cuerpo");
    expect(text.content).toContain("title: Hola");
    const matter = await evaluateVaultNode(node("get-frontmatter"), async (pin) => {
      if (pin === "file") return "Público/Lógica/nota.md";
      if (pin === "key") return "count";
      return undefined;
    }, browse);
    expect(matter.value).toBe(2);
    expect(matter.frontmatter).toMatchObject({ title: "Hola", count: 2, ok: true, tags: ["a", "b"] });
    const missing = await evaluateVaultNode(node("get-frontmatter"), async (pin) => {
      if (pin === "file") return "Público/Lógica/nota.md";
      if (pin === "key") return "no-esta";
      return undefined;
    }, browse);
    expect(missing.value).toBeUndefined();
    const empty = await evaluateVaultNode(node("get-frontmatter"), async (pin) => pin === "file" ? "Público/Lógica/vacio.md" : undefined, browse);
    expect(empty.frontmatter).toEqual({});
    setLocaleOverride("es");
    try {
      expect(await failure(evaluateVaultNode(node("read-file"), async () => "Público/Lógica/no.md", browse))).toMatch(/no es un archivo/);
    } finally {
      setLocaleOverride(null);
    }
  });

  test("lista workflows y resuelve un id o un archivo", async () => {
    setLocaleOverride("en");
    const browse = view();
    try {
      const listed = await evaluateVaultNode(node("get-workflows"), async (pin) => pin === "folder" ? "Público/Lógica" : undefined, browse);
      expect(listed.workflows).toEqual(["demo.flujo", "dos.flujo", "uno.flujo"]);
      const zone = await evaluateVaultNode(node("get-workflows"), async (pin) => pin === "zone" ? "Público" : undefined, browse);
      expect(zone.workflows).toEqual(["demo.flujo", "dos.flujo", "otro.flujo", "uno.flujo"]);
      expect(await evaluateVaultNode(node("get-workflow"), async (pin) => pin === "file" ? "Público/Lógica/demo.workflow" : undefined, browse))
        .toEqual({ workflow: "demo.flujo" });
      expect(await evaluateVaultNode(node("get-workflow"), async (pin) => pin === "id" ? "otro.flujo" : undefined, browse))
        .toEqual({ workflow: "otro.flujo" });
      expect(await failure(evaluateVaultNode(node("get-workflow"), async (pin) => pin === "file" ? "Público/Lógica/nota.md" : undefined, browse)))
        .toMatch(/not a workflow/);
      expect(await failure(evaluateVaultNode(node("get-workflow"), async (pin) => pin === "file" ? "Público/Lógica/sin-id.workflow" : undefined, browse)))
        .toMatch(/does not declare/);
      expect(await failure(evaluateVaultNode(node("get-workflow"), async (pin) => pin === "file" ? "Público/Lógica/doble.workflow" : undefined, browse)))
        .toMatch(/more than one/);
      expect(await failure(evaluateVaultNode(node("get-workflow"), async (pin) => pin === "id" ? "secreto.flujo" : undefined, browse)))
        .toMatch(/not found/);
      expect(await failure(evaluateVaultNode(node("read-file"), async () => "Privado/Lógica/secreto.workflow", browse))).toMatch(/cannot see/);
      expect(await failure(evaluateVaultNode(node("get-workflows"), async () => undefined, browse))).toMatch(/folder, a subvault or a zone/);
      const pins = dataPins(node("get-workflow"));
      expect(pins.find((pin) => pin.key === "workflow")?.type).toEqual({ name: "Workflow" });
      expect(dataPins(node("get-workflows")).find((pin) => pin.key === "workflows")?.type).toEqual({ name: "Array", element: "Workflow" });
    } finally {
      setLocaleOverride(null);
    }
  });

  test("Run Workflow usa el id escrito y, si hay cable, el pin", async () => {
    const card = (id: string, lines: string[]) => ({
      id: `canvas-${id}`, type: "text", text: ["```" + WORKFLOW_FENCE_LANG, `id: ${id}`, ...lines, "```"].join("\n"),
    });
    const called: string[] = [];
    const runtime = {
      execute: () => Promise.resolve(undefined),
      update: () => undefined,
      call: (workflow: string) => {
        called.push(workflow);
        return Promise.resolve({
          results: new Map([["salida", { node: { type: "return" as const, id: "fin", name: "salida" }, data: workflow }]]),
        });
      },
      vault: view(),
    };
    const plain = readWorkflowGraph({
      nodes: [
        card("inicio", ["type: event", "event: manual"]),
        card("llamar", ["type: call", "workflow: escrito", "output: salida"]),
        card("fin", ["type: return", "name: salida"]),
      ],
      edges: [
        { fromNode: "canvas-inicio", toNode: "canvas-llamar" },
        { fromNode: "canvas-llamar", toNode: "canvas-fin" },
      ],
    }, Bun.YAML.parse);
    const plainResult = await runWorkflow(plain, "inicio", runtime);
    expect(called).toEqual(["escrito"]);
    expect(plainResult.get("salida")?.data).toBe("escrito");
    const wired = readWorkflowGraph({
      nodes: [
        card("inicio", ["type: event", "event: manual"]),
        card("ref", ["type: vault", "op: get-workflow", "values:", "  file: Público/Lógica/demo.workflow"]),
        card("llamar", ["type: call", "workflow: escrito", "output: salida"]),
        card("fin", ["type: return", "name: salida"]),
      ],
      edges: [
        { fromNode: "canvas-inicio", toNode: "canvas-llamar" },
        { fromNode: "canvas-llamar", toNode: "canvas-fin" },
        { fromNode: "canvas-ref", fromPin: "workflow", toNode: "canvas-llamar", toPin: "workflow" },
      ],
    }, Bun.YAML.parse);
    await runWorkflow(wired, "inicio", runtime);
    expect(called).toEqual(["escrito", "demo.flujo"]);
  });
});
