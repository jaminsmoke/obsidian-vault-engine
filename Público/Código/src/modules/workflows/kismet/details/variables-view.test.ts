// @ts-nocheck — happy-dom vs lib.dom tipados en el mismo proyecto de tsc.
import { Window } from "happy-dom";
import { describe, expect, test } from "bun:test";
import { setLocaleOverride, withLocale } from "../../../../core/i18n";
import { openWorkflowFence } from "../../shared/fence";
import { inspect } from "../editor/scene/document";
import { SectionMemory } from "./ui/state";
import { renderVariables } from "./variables-view";

const happy = new Window({ url: "https://vault.local/" });
const card = (fileId: string, config: Record<string, unknown>) => ({
  id: fileId, type: "text", x: 0, y: 0, width: 220, height: 110, text: openWorkflowFence(JSON.stringify(config)),
});
const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

function mount(save: (variables: Record<string, unknown>) => Promise<void>) {
  const draft = inspect({
    variables: { total: { type: "Number", default: 3 }, notas: { type: "Array<File>" } },
    nodes: [card("e", { type: "event", event: "manual", id: "inicio", label: "Inicio", vars: { limite: { type: "number", default: 10 } } })],
  }, Bun.YAML.parse);
  const parent: HTMLElement = happy.document.body.appendChild(happy.document.createElement("div"));
  const lockable = renderVariables(parent, draft.graph, new SectionMemory(), save);
  return { parent, lockable };
}

const enter = (input: HTMLInputElement, value: string) => {
  input.value = value;
  input.dispatchEvent(new happy.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
};

describe("sección Variables del panel Details (P257)", () => {
  test("pinta las variables del documento y las vars heredadas de solo lectura", () => withLocale("es", () => {
    const { parent, lockable } = mount(() => Promise.resolve());
    expect(parent.querySelector('[data-detail-section="workflow:variables"]')).not.toBeNull();
    const names = [...parent.querySelectorAll('[data-detail-key="workflow:variables:list.name"] input')].map((input: HTMLInputElement) => input.value);
    expect(names).toEqual(["total", "notas"]);
    const types = [...parent.querySelectorAll('[data-detail-key="workflow:variables:list.type"] select')].map((select: HTMLSelectElement) => select.value);
    expect(types).toEqual(["Number", "Array<File>"]);
    const defaults = [...parent.querySelectorAll('[data-detail-key="workflow:variables:list.default"] input')].map((input: HTMLInputElement) => input.value);
    expect(defaults).toEqual(["3", ""]);
    const legacy = parent.querySelector('[data-detail-key="workflow:variables:legacy:limite"]');
    expect(legacy?.textContent).toContain("Number · 10");
    expect(legacy?.querySelector("input, select")).toBeNull();
    expect(lockable).toHaveLength(6);
  }));

  test("al confirmar un cambio guarda todas las variables; un error se queda en la lista", async () => {
    setLocaleOverride("es");
    const saved: Array<Record<string, unknown>> = [];
    const { parent } = mount((variables) => { saved.push(variables); return Promise.resolve(); });
    const defaults = [...parent.querySelectorAll('[data-detail-key="workflow:variables:list.default"] input')] as HTMLInputElement[];
    enter(defaults[0], "8");
    await tick();
    expect(saved).toEqual([{ total: { type: "Number", default: 8 }, notas: { type: "Array<File>" } }]);
    const names = [...parent.querySelectorAll('[data-detail-key="workflow:variables:list.name"] input')] as HTMLInputElement[];
    enter(names[1], "limite");
    await tick();
    expect(saved).toHaveLength(1);
    expect(parent.textContent).toContain("La variable limite está repetida.");
    setLocaleOverride(null);
  });
});
