import sample from "../../../src/modules/workspaces/fixtures/workflows/repositorios-sin-actividad.workflow";
import { parseWorkflowDocument, serializeWorkflowDocument } from "../../../src/modules/workspaces/workflows/canvas/format";
import { readWorkflowGraph, type WorkflowEdge } from "../../../src/modules/workspaces/workflows/canvas/graph";
import { runWorkflow } from "../../../src/modules/workspaces/workflows/engine/run";
import type { Renderer } from "./native";

type Parse = (source: string) => unknown;

const layout: Record<string, [number, number]> = {
  inicio: [18, 140], consulta: [279, 140], recorrer: [540, 140],
  filtro: [801, 140], publicar: [1100, 0], antiguos: [1361, 0], otros: [1100, 280],
};
const presentation: Record<string, [number, string]> = {
  event: [0, "Evento manual"], tool: [1, "Herramienta · GitHub"], for: [2, "Recorrer la lista"],
  if: [2, "Evaluar el último push"], return: [3, "Salida · Base"], print: [3, "Mostrar resultado"],
};
const sampleRows = [
  { full_name: "equipo/archivo", pushed_at: "2026-09-01T10:00:00Z", archived: false },
  { full_name: "equipo/actual", pushed_at: "2026-12-01T10:00:00Z", archived: false },
];

export function loadPilot(parse: Parse, saved?: string) {
  const document = parseWorkflowDocument(saved ?? sample);
  const graph = readWorkflowGraph(document, parse);
  const positions = new Map(document.nodes.flatMap((card) => {
    if (!card || typeof card !== "object" || !("id" in card) || typeof card.id !== "string"
      || !("x" in card) || typeof card.x !== "number" || !("y" in card) || typeof card.y !== "number") return [];
    return [[card.id, [card.x, card.y]] as const];
  }));
  const nodes = new Map([...graph.nodes.keys()].map((id, index) => [id, index + 1]));
  const links = new Map<WorkflowEdge, number>();

  function populate(renderer: Renderer) {
    let nextPin = 100;
    let nextLink = 1000;
    const pinIds = new Map<string, number>();
    function pin(node: string, id: string, kind: number, input: number, label: string) {
      const index = nextPin++;
      pinIds.set(node + ":" + id, index);
      renderer.send("pin", nodes.get(node)!, index, kind, input, label);
    }

    for (const [id, node] of graph.nodes) {
      const [family, detail] = presentation[node.type];
      const [x, y] = (saved && positions.get(id)) || layout[id];
      renderer.send("node", nodes.get(id)!, node.label ?? id, detail, family, x, y);
      if (node.type !== "event") pin(id, "in", 0, 1, "Entrada");
      if (node.type === "if") {
        pin(id, "true", 0, 0, "Sí");
        pin(id, "false", 0, 0, "No");
      } else if (node.type !== "print") {
        pin(id, "next", 0, 0, "Salida");
      }
      if (node.type === "event") {
        pin(id, "days", 2, 0, "Días");
      } else {
        if (node.type !== "tool") pin(id, "items", 1, 1, "Repositorios");
        if (node.type === "if") {
          pin(id, "days", 2, 1, "Días · Inicio");
          pin(id, "true-list", 1, 0, "Antiguos");
          pin(id, "false-list", 1, 0, "Recientes");
        } else if (node.type !== "print") {
          pin(id, "next-list", 1, 0, "Repositorios");
        }
      }
    }

    for (const edges of graph.outgoing.values()) {
      for (const edge of edges) {
        const flow = nextLink++;
        links.set(edge, flow);
        renderer.send("link", flow, pinIds.get(edge.from + ":" + edge.port)!, pinIds.get(edge.to + ":in")!, 0);
        const source = pinIds.get(edge.from + ":" + edge.port + "-list");
        if (source !== undefined) renderer.send("link", nextLink++, source, pinIds.get(edge.to + ":items")!, 1);
      }
    }
  }

  function serialize(renderer: Renderer) {
    return serializeWorkflowDocument({ ...document, nodes: document.nodes.map((card) => {
      if (!card || typeof card !== "object" || !("id" in card) || typeof card.id !== "string") return card;
      const id = nodes.get(card.id);
      if (id === undefined) return card;
      return { ...card, x: Math.round(renderer.get("node_x", id)), y: Math.round(renderer.get("node_y", id)) };
    }) });
  }

  async function run(days: number) {
    const events: Array<{ node: number; state: number; label: string } | { link: number }> = [];
    const result = await runWorkflow(graph, "inicio", {
      now: () => Date.UTC(2026, 11, 9),
      execute: () => Promise.resolve({ repositories: sampleRows }),
      update: (id, value) => {
        if (value.status === "running" || value.status === "done") {
          events.push({ node: nodes.get(id)!, state: value.status === "running" ? 1 : 2, label: graph.nodes.get(id)?.label ?? id });
        }
      },
      transition: (edge) => { events.push({ link: links.get(edge)! }); },
    }, { dias: days });
    const output = result.get("repositorios")?.data;
    return { events, rows: Array.isArray(output) ? output.length : 0 };
  }

  return { populate, serialize, run, nodes: nodes.size, reset: (renderer: Renderer) => {
    for (const id of nodes.values()) renderer.send("node_state", id, 0);
  } };
}
