import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  WORKFLOW_FILE_EXTENSION,
  WORKFLOW_FORMAT_VERSION,
  isCanvasPath,
  isWorkflowPath,
  isWorkflowSourceExtension,
  isWorkflowSourcePath,
  parseWorkflowDocument,
  serializeWorkflowDocument,
  workflowFileExtensions,
  type WorkflowDocument,
} from "../src/workflows/canvas/format";
import { readWorkflowGraph, type WorkflowGraph } from "../src/workflows/canvas/graph";

const workflowPath = resolve(
  import.meta.dir,
  "../ComposioPluginVault/Workspaces/GitHub/Repositorios sin actividad/Flujo.workflow",
);

const nativeCanvasPath = resolve(
  import.meta.dir,
  "../ComposioPluginVault/Documentación/Desarrollo/Bloques/Revisión de bloques.canvas",
);

const workflowsRoot = resolve(import.meta.dir, "../ComposioPluginVault/Workspaces");

function edgeKeys(graph: WorkflowGraph): string[] {
  const keys: string[] = [];
  for (const [from, edges] of graph.outgoing) {
    for (const edge of edges) keys.push(`${from}>${edge.port}>${edge.to}`);
  }
  return keys.sort();
}

function graphFingerprint(graph: WorkflowGraph): {
  nodes: string[];
  edges: string[];
} {
  return {
    nodes: [...graph.nodes.keys()].sort(),
    edges: edgeKeys(graph),
  };
}

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}

describe("extensiones de archivo de workflow", () => {
  test("reconoce .workflow y .canvas", () => {
    expect(WORKFLOW_FILE_EXTENSION).toBe("workflow");
    expect(workflowFileExtensions()).toEqual(["workflow"]);
    expect(isWorkflowSourceExtension("workflow")).toBe(true);
    expect(isWorkflowSourceExtension("canvas")).toBe(true);
    expect(isWorkflowSourceExtension("md")).toBe(false);
    expect(isWorkflowPath("Workspaces/GitHub/Flujo.workflow")).toBe(true);
    expect(isCanvasPath("Workspaces/GitHub/Flujo.canvas")).toBe(true);
    expect(isWorkflowSourcePath("a.WORKFLOW")).toBe(true);
    expect(isWorkflowSourcePath("a.md")).toBe(false);
  });
});

describe("parse/serialize .workflow", () => {
  test("un .workflow equivalente a un .canvas produce el mismo grafo", () => {
    const workflowDoc = parseWorkflowDocument(readFileSync(workflowPath, "utf8"));
    const { composioWorkflowVersion: _version, ...canvasLike } = workflowDoc;
    const canvasDoc = parseWorkflowDocument(JSON.stringify(canvasLike));
    const fromWorkflow = readWorkflowGraph(workflowDoc, Bun.YAML.parse);
    const fromCanvas = readWorkflowGraph(canvasDoc, Bun.YAML.parse);
    expect(graphFingerprint(fromWorkflow)).toEqual(graphFingerprint(fromCanvas));
    expect(workflowDoc.composioWorkflowVersion).toBe(WORKFLOW_FORMAT_VERSION);
  });

  test("los .canvas nativos siguen parseándose (sin exigir composioWorkflowVersion)", () => {
    const canvasLike: WorkflowDocument = {
      nodes: [
        {
          id: "c1",
          type: "text",
          text: "```composio-workflow\ntype: start\nid: inicio\nworkflow: demo.canvas\n```",
        },
      ],
      edges: [],
    };
    const canvasDoc = parseWorkflowDocument(JSON.stringify(canvasLike));
    expect(canvasDoc.composioWorkflowVersion).toBeUndefined();
    expect(readWorkflowGraph(canvasDoc, Bun.YAML.parse).nodes.has("inicio")).toBe(true);

    const native = parseWorkflowDocument(readFileSync(nativeCanvasPath, "utf8"));
    expect(Array.isArray(native.nodes)).toBe(true);
    expect(native.composioWorkflowVersion).toBeUndefined();
  });

  test("round-trip serialize → parse conserva nodos y aristas del motor", () => {
    const workflowDoc = parseWorkflowDocument(readFileSync(workflowPath, "utf8"));
    const once = parseWorkflowDocument(serializeWorkflowDocument(workflowDoc));
    const twice = parseWorkflowDocument(serializeWorkflowDocument(once));
    const g1 = graphFingerprint(readWorkflowGraph(once, Bun.YAML.parse));
    const g2 = graphFingerprint(readWorkflowGraph(twice, Bun.YAML.parse));
    expect(g2).toEqual(g1);
  });

  test("rechaza JSON sin nodes", () => {
    expect(() => parseWorkflowDocument("{}")).toThrow(/grafo válido/);
    expect(() => parseWorkflowDocument("{")).toThrow();
  });

  test("serialize exige nodes", () => {
    expect(() =>
      serializeWorkflowDocument({ nodes: undefined as unknown as unknown[] }),
    ).toThrow(/nodes/);
  });

  test("un documento mínimo .workflow es ejecutable por readWorkflowGraph", () => {
    const minimal: WorkflowDocument = {
      nodes: [
        {
          id: "c1",
          type: "text",
          x: 0,
          y: 0,
          width: 100,
          height: 80,
          text: "```composio-workflow\ntype: start\nid: inicio\nworkflow: demo.test\n```",
        },
        {
          id: "c2",
          type: "text",
          x: 120,
          y: 0,
          width: 100,
          height: 80,
          text: "```composio-workflow\ntype: print\nid: salida\nlabel: Salida\nformat: list\n```",
        },
      ],
      edges: [
        {
          id: "e1",
          fromNode: "c1",
          fromSide: "right",
          toNode: "c2",
          toSide: "left",
          toEnd: "arrow",
        },
      ],
    };
    const raw = serializeWorkflowDocument(minimal);
    expect(raw).toContain(`"composioWorkflowVersion": ${WORKFLOW_FORMAT_VERSION}`);
    const graph = readWorkflowGraph(parseWorkflowDocument(raw), Bun.YAML.parse);
    expect([...graph.nodes.keys()].sort()).toEqual(["inicio", "salida"]);
    expect(edgeKeys(graph)).toEqual(["inicio>next>salida"]);
  });

  test("los workflows migrados viven como .workflow y el Canvas nativo de docs no", () => {
    const toPosix = (path: string) => path.split("\\").join("/");
    const workflowFiles = walk(workflowsRoot).filter((path) => path.endsWith(".workflow"));
    const canvasInWorkflows = walk(workflowsRoot).filter((path) => path.endsWith(".canvas"));
    expect(canvasInWorkflows).toEqual([]);
    expect(workflowFiles.map(toPosix).sort()).toEqual([
      toPosix(resolve(workflowsRoot, "GitHub/Archivados/Flujo.workflow")),
      toPosix(resolve(workflowsRoot, "GitHub/Repositorios sin actividad/Flujo.workflow")),
    ].sort());

    const ids = new Set<string>();
    for (const path of workflowFiles) {
      const doc = parseWorkflowDocument(readFileSync(path, "utf8"));
      const graph = readWorkflowGraph(doc, Bun.YAML.parse);
      expect(graph.nodes.has("inicio")).toBe(true);
      for (const node of graph.nodes.values()) {
        if (node.type === "start" && typeof node.workflow === "string") {
          ids.add(node.workflow);
        }
      }
    }
    expect([...ids].sort()).toEqual([
      "github.repositorios-archivados",
      "github.repositorios-sin-actividad",
    ]);
  });
});
