import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../core/i18n";
import { readWorkflowGraph } from "../kismet/document/graph";
import { parseWorkflowDocument } from "../kismet/document/format";
import {
  buildWorkflowTemplate,
  workflowTemplateChoices,
  type WorkflowTemplateId,
} from "./catalog";

const parse = Bun.YAML.parse;
const ids: WorkflowTemplateId[] = ["blank", "read-list", "branch", "event-return"];

describe("workflow templates (P152–P154)", () => {
  test("hay cuatro elecciones de plantilla", () => {
    expect(workflowTemplateChoices().map((c) => c.id).sort()).toEqual([...ids].sort());
  });

  test("cada plantilla produce un grafo válido con el workflow id", () => {
    for (const id of ids) {
      const raw = buildWorkflowTemplate(id, "demo.flujo");
      const doc = parseWorkflowDocument(raw);
      const graph = readWorkflowGraph(doc, parse);
      const start = [...graph.nodes.values()].find((n) => n.type === "event");
      expect(start?.type).toBe("event");
      if (start?.type === "event") {
        expect(start.workflow).toBe("demo.flujo");
        expect(start.event).toBe("manual");
      }
    }
  });

  test("read-list encadena evento → dataview → print", () => {
    const graph = readWorkflowGraph(
      parseWorkflowDocument(buildWorkflowTemplate("read-list", "x")),
      parse,
    );
    const types = [...graph.nodes.values()].map((n) => n.type).sort();
    expect(types).toEqual(["dataview", "event", "print"]);
  });

  test("branch tiene if con dos salidas", () => {
    const graph = readWorkflowGraph(
      parseWorkflowDocument(buildWorkflowTemplate("branch", "x")),
      parse,
    );
    const outs = graph.outgoing.get("condicion") ?? [];
    expect(outs.map((e) => e.port).sort()).toEqual(["false", "true"]);
  });

  test("event-return expone salida nombrada", () => {
    const graph = readWorkflowGraph(
      parseWorkflowDocument(buildWorkflowTemplate("event-return", "x")),
      parse,
    );
    const ret = [...graph.nodes.values()].find((n) => n.type === "return");
    expect(ret?.type === "return" ? ret.name : undefined).toBe("data");
    withLocale("es", () => {
      const es = readWorkflowGraph(
        parseWorkflowDocument(buildWorkflowTemplate("event-return", "x")),
        parse,
      );
      const retEs = [...es.nodes.values()].find((n) => n.type === "return");
      expect(retEs?.type === "return" ? retEs.name : undefined).toBe("datos");
    });
  });

  test("las etiquetas de rama siguen el idioma activo (P169)", () => {
    const es = withLocale("es", () => buildWorkflowTemplate("branch", "x"));
    const en = withLocale("en", () => buildWorkflowTemplate("branch", "x"));
    expect(es).toContain("label: Sí");
    expect(es).toContain("label: No");
    expect(en).toContain("label: Yes");
    expect(en).not.toContain("Sí");
  });
});
