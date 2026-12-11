import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  WORKFLOW_FILE_EXTENSION,
  WORKFLOW_FORMAT_VERSION,
  isCanvasPath,
  isInvalidWorkflowGraphError,
  isWorkflowPath,
  isWorkflowSourceExtension,
  isWorkflowSourcePath,
  parseWorkflowDocument,
  serializeWorkflowDocument,
  workflowFileExtensions,
  type WorkflowDocument,
} from "./format";
import { withLocale } from "../../../../core/i18n";
import { openWorkflowFence } from "../../shared/fence";
import { readWorkflowGraph, type WorkflowGraph } from "./graph";

const workflowPath = resolve(
  import.meta.dir,
  "../../__fixtures__/workflows/repositorios-sin-actividad.workflow",
);

const nativeCanvasPath = resolve(
  import.meta.dir,
  "../../__fixtures__/native-canvas.canvas",
);

const workflowsRoot = resolve(
  import.meta.dir,
  "../../../../../../../Público/Lógica",
);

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
    expect(isWorkflowPath("Público/Lógica/GitHub/Flujo.workflow")).toBe(true);
    expect(isCanvasPath("Público/Lógica/GitHub/Flujo.canvas")).toBe(true);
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
          text: openWorkflowFence(
            "type: start",
            "id: inicio",
            "workflow: demo.canvas",
          ),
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
    withLocale("es", () => {
      expect(() => parseWorkflowDocument("{}")).toThrow(/grafo válido/);
    });
    withLocale("en", () => {
      expect(() => parseWorkflowDocument("{}")).toThrow(/valid graph/);
    });
    for (const locale of ["es", "en"]) {
      withLocale(locale, () => {
        let caught: unknown;
        try { parseWorkflowDocument("{}"); } catch (error) { caught = error; }
        expect(isInvalidWorkflowGraphError(caught)).toBe(true);
        expect(isInvalidWorkflowGraphError(new Error("grafo válido"))).toBe(false);
      });
    }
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
          text: openWorkflowFence(
            "type: start",
            "id: inicio",
            "workflow: demo.test",
          ),
        },
        {
          id: "c2",
          type: "text",
          x: 120,
          y: 0,
          width: 100,
          height: 80,
          text: openWorkflowFence(
            "type: print",
            "id: salida",
            "label: Salida",
            "format: list",
          ),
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

  test("el workspace de ejemplo en la bóveda es .workflow y el Canvas nativo de docs no", () => {
    const toPosix = (path: string) => path.split("\\").join("/");
    const workflowFiles = walk(workflowsRoot).filter((path) => path.endsWith(".workflow"));
    const canvasInWorkflows = walk(workflowsRoot).filter((path) => path.endsWith(".canvas"));
    expect(canvasInWorkflows).toEqual([]);
    expect(workflowFiles.map(toPosix).sort()).toEqual([
      toPosix(resolve(workflowsRoot, "Dataview/Cobertura de herramientas/Flujo.workflow")),
      toPosix(resolve(workflowsRoot, "GitHub/Repositories List/Flujo.workflow")),
      toPosix(resolve(workflowsRoot, "Templater/Acta de reunión/Flujo.workflow")),
    ].sort());

    const load = (relative: string) =>
      readWorkflowGraph(
        parseWorkflowDocument(readFileSync(resolve(workflowsRoot, relative), "utf8")),
        Bun.YAML.parse,
      );
    const github = load("GitHub/Repositories List/Flujo.workflow");
    const githubStart = github.nodes.get("inicio");
    const githubReturn = github.nodes.get("salida");
    expect(githubStart?.type === "event" ? githubStart.workflow : undefined)
      .toBe("github.repositories-list");
    expect(githubReturn?.type === "return" ? githubReturn.name : undefined)
      .toBe("repositorios");

    const dataview = load("Dataview/Cobertura de herramientas/Flujo.workflow");
    const dataviewStart = dataview.nodes.get("inicio");
    const dataviewReturn = dataview.nodes.get("salida");
    expect(dataviewStart?.type === "event" ? dataviewStart.workflow : undefined)
      .toBe("dataview.cobertura-herramientas");
    expect(dataviewReturn?.type === "return" ? dataviewReturn.name : undefined)
      .toBe("cobertura");

    const templater = load("Templater/Acta de reunión/Flujo.workflow");
    const templaterStart = templater.nodes.get("inicio");
    const templaterReturn = templater.nodes.get("salida");
    expect(templaterStart?.type === "event" ? templaterStart.workflow : undefined)
      .toBe("templater.acta-reunion");
    expect(templaterReturn?.type === "return" ? templaterReturn.name : undefined)
      .toBe("acta");
    expect(templater.nodes.get("acta")?.type).toBe("templater");
  });

  test("las plantillas de Templater de los ejemplos existen en el repo (P188)", () => {
    const repoRoot = resolve(workflowsRoot, "../..");
    const workflows = walk(workflowsRoot).filter((path) => path.endsWith(".workflow"));
    const templates: string[] = [];
    for (const path of workflows) {
      const graph = readWorkflowGraph(
        parseWorkflowDocument(readFileSync(path, "utf8")),
        Bun.YAML.parse,
      );
      for (const node of graph.nodes.values()) {
        if (node.type === "templater") templates.push(node.template);
      }
    }
    expect(templates.length).toBeGreaterThan(0);
    for (const template of templates) {
      expect(existsSync(resolve(repoRoot, template))).toBe(true);
      expect(template.startsWith("Workspaces/")).toBe(false);
    }
  });
});
