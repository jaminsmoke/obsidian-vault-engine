// @ts-nocheck — happy-dom vs lib.dom tipados en el mismo proyecto de tsc.
import { Window } from "happy-dom";
import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { openWorkflowFence } from "../../shared/fence";
import { inspect } from "../editor/scene/document";
import { SectionMemory } from "./ui/state";
import { renderWorkflowView } from "./workflow-view";
import { eventNeedsWorkflow, eventTrigger, sharedWorkflowId } from "./workflow-summary";

const parse = (source: string): unknown => Bun.YAML.parse(source);
const happy = new Window({ url: "https://vault.local/" });
const card = (fileId: string, config: Record<string, unknown>) => ({
  id: fileId, type: "text", x: 0, y: 0, width: 220, height: 110, text: openWorkflowFence(JSON.stringify(config)),
});
const draftOf = (...configs: Array<Record<string, unknown>>) =>
  inspect({ nodes: configs.map((config, index) => card(`c${index}`, config)) }, parse);

describe("vista de workflow del panel Details (P250)", () => {
  test("resumen de eventos y aviso sin workflow", () => withLocale("es", () => {
    const draft = draftOf(
      { id: "cada", type: "event", event: "interval", every: "15m", workflow: "mi.flujo" },
      { id: "hora", type: "event", event: "schedule", time: "09:00", days: ["mon", "fri"], inputs: { n: { type: "number" } } },
    );
    const [interval, schedule] = [draft.graph.nodes.get("cada"), draft.graph.nodes.get("hora")];
    expect(eventTrigger(interval)).toContain("15m");
    expect(eventTrigger(schedule)).toContain("09:00");
    expect(eventTrigger(schedule)).toContain("n");
    expect(eventNeedsWorkflow(interval)).toBe(false);
    expect(eventNeedsWorkflow(schedule)).toBe(true);
    expect(sharedWorkflowId(draft.graph)).toBe("mi.flujo");
  }));

  test("ids distintos: sin id común", () => {
    const draft = draftOf(
      { id: "a", type: "event", event: "manual", workflow: "uno" },
      { id: "b", type: "event", event: "manual", workflow: "dos" },
    );
    expect(sharedWorkflowId(draft.graph)).toBeUndefined();
  });

  test("pinta General, Eventos, Salidas, Nodos plegados y Última ejecución; el id se guarda al confirmar", async () => withLocale("es", async () => {
    const draft = draftOf(
      { id: "inicio", type: "event", event: "file-open", match: "Notas/**" },
      { id: "fin", type: "return", name: "datos", base: { titulo: "title" } },
    );
    const parent: HTMLElement = happy.document.body.appendChild(happy.document.createElement("div"));
    const saved: string[] = [];
    const selected: string[] = [];
    const view = renderWorkflowView(parent, {
      path: "Lógica/Flujo.workflow", draft, memory: new SectionMemory(), filter: { query: "" },
      onSelect: (id) => selected.push(id),
      setWorkflowId: (workflow) => {
        if (workflow === "Mal") return Promise.reject(new Error("id inválido"));
        saved.push(workflow);
        return Promise.resolve();
      },
      setVariables: () => Promise.resolve(),
      setSubscriptions: () => Promise.resolve(),
    });
    const sections = [...parent.querySelectorAll("[data-detail-section]")].map((section: HTMLElement) => section.dataset.detailSection);
    expect(sections).toEqual([
      "workflow:general", "workflow:variables", "workflow:subscriptions",
      "workflow:events", "workflow:outputs", "workflow:nodes", "workflow:last-run",
    ]);
    // Banda: archivo, Ejecutar workflow (sin editor, desactivado) y filtro.
    expect(parent.querySelector(".ve-details-band-name")?.textContent).toBe("Flujo.workflow");
    expect(parent.querySelector('.ve-details-band [data-action="run"]')?.disabled).toBe(true);
    expect(parent.querySelector(".ve-details-band .ve-details-filter")).not.toBeNull();
    // General en orden canónico y todo en la rejilla de tres carriles.
    const general = [...parent.querySelectorAll('[data-detail-section="workflow:general"] .ve-details-prop')]
      .map((row: HTMLElement) => row.dataset.detailKey);
    expect(general).toEqual(["file", "path", "workflow"]);
    expect(new Set([...parent.querySelectorAll(".ve-details-row")].map((row: HTMLElement) => row.children.length))).toEqual(new Set([2]));
    expect([...parent.querySelectorAll(".ve-details-note-row")].every((note: HTMLElement) => note.children.length === 1)).toBe(true);
    expect(parent.querySelector(".ve-details-hint:not(.ve-details-row *)")).toBeNull();
    const lastRun: HTMLElement | null = parent.querySelector('[data-detail-section="workflow:last-run"] .ve-details-group-body');
    expect(lastRun?.hidden).toBe(true);
    const runRows = [...parent.querySelectorAll('[data-detail-section="workflow:last-run"] .ve-details-prop')]
      .map((row: HTMLElement) => row.dataset.detailKey);
    expect(runRows).toEqual(["run.status", "run.result"]);
    const nodes: HTMLElement | null = parent.querySelector('[data-detail-section="workflow:nodes"] .ve-details-group-body');
    expect(nodes?.hidden).toBe(true);
    expect(view.rows.size).toBe(2);
    const warning: HTMLElement | null = parent.querySelector('[data-detail-key="event:inicio"] .ve-details-prop-error');
    expect(warning?.hidden).toBe(false);
    const jump: HTMLButtonElement | null = parent.querySelector('[data-detail-key="return:fin"] button.ve-details-row-link');
    jump?.click();
    expect(selected).toEqual(["fin"]);

    const input: HTMLInputElement | null = parent.querySelector('[data-detail-key="workflow"] input');
    const enter = (value: string) => {
      if (!input) return;
      input.value = value;
      input.dispatchEvent(new happy.KeyboardEvent("keydown", { key: "Enter", bubbles: true }) as unknown as Event);
    };
    enter("mi.flujo");
    enter("Mal");
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(saved).toEqual(["mi.flujo"]);
    expect(parent.querySelector('[data-detail-key="workflow"]')?.classList.contains("has-error")).toBe(true);
    view.setLocked(true);
    expect(input?.disabled).toBe(true);
  }));
});
