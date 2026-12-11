// @ts-nocheck — happy-dom vs lib.dom tipados en el mismo proyecto de tsc.
import { Window } from "happy-dom";
import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../core/i18n";
import { detailArray } from "./array";
import { numberControl, textControl, weekdaysControl } from "./controls";
import { applyDetailFilter } from "./filter";
import { detailRow } from "./row";
import { detailSection } from "./section";
import { SectionMemory } from "./state";
import { detailToolbar } from "./toolbar";

const happy = new Window({ url: "https://vault.local/" });
const root = () => happy.document.body.appendChild(happy.document.createElement("div"));
const key = (target: HTMLElement, name: string): void => {
  target.dispatchEvent(new happy.KeyboardEvent("keydown", { key: name, bubbles: true }) as unknown as Event);
};
const click = (target: Element | null | undefined): void => { (target as HTMLElement).click(); };

describe("kit Details (P248)", () => {
  test("DetailSection pliega con aria-expanded, recuerda y responde a ← →", () => {
    const memory = new SectionMemory();
    const section = detailSection(root(), { key: "tool:paginate", title: "Paginación", open: false, memory });
    expect(section.toggle.getAttribute("aria-expanded")).toBe("false");
    expect(section.body.hidden).toBe(true);
    section.toggle.click();
    expect(section.isOpen()).toBe(true);
    expect(memory.isOpen("tool:paginate", false)).toBe(true);
    key(section.toggle, "ArrowLeft");
    expect(section.isOpen()).toBe(false);
    const again = detailSection(root(), { key: "tool:paginate", title: "Paginación", open: true, memory });
    expect(again.isOpen()).toBe(false);
  });

  test("DetailRow enseña ↩ solo si difiere del defecto", () => {
    let value: unknown = 100;
    const row = detailRow(root(), { key: "limit", fallback: 100, read: () => value, onReset: () => { value = 100; } });
    const reset = row.root.querySelector(".ve-details-reset");
    expect(reset.hidden).toBe(true);
    value = 20;
    row.refresh();
    expect(reset.hidden).toBe(false);
    click(reset);
    row.refresh();
    expect(reset.hidden).toBe(true);
    row.setError("mal");
    expect(row.root.classList.contains("has-error")).toBe(true);
  });

  test("los controles confirman con Enter solo si cambió el valor y Escape deshace", () => {
    let commits = 0;
    const control = textControl(root(), { value: "a", onCommit: () => { commits += 1; } });
    const input = control.el;
    key(input, "Enter");
    expect(commits).toBe(0);
    input.value = "b";
    key(input, "Enter");
    expect(commits).toBe(1);
    input.value = "c";
    key(input, "Escape");
    expect(control.get()).toBe("b");
    const number = numberControl(root(), { value: 5 });
    number.set(undefined);
    expect(number.get()).toBeUndefined();
  });

  test("weekdays: 7 chips con aria-pressed", () => withLocale("es", () => {
    let commits = 0;
    const days = weekdaysControl(root(), { value: ["mon", "fri"], onCommit: () => { commits += 1; } });
    expect(days.el.querySelectorAll("button")).toHaveLength(7);
    expect(days.get()).toEqual(["mon", "fri"]);
    click(days.el.querySelector('[data-day="sun"]'));
    expect(days.get()).toEqual(["mon", "fri", "sun"]);
    expect(commits).toBe(1);
  }));

  test("DetailArray cuenta, añade, quita y vacía", () => withLocale("es", () => {
    const changes: string[][] = [];
    const list = detailArray(root(), {
      key: "print:columns", title: "Columnas", items: ["a", "b"], create: () => "", memory: new SectionMemory(),
      render: (row, item) => { const input = textControl(row, { value: item }); return () => input.get(); },
      onChange: (items) => changes.push(items),
    });
    expect(list.section.root.querySelector(".ve-details-group-count").textContent).toBe("2 elementos");
    click(list.section.actions.querySelector("button"));
    expect(list.size()).toBe(3);
    expect(changes).toEqual([]);
    click(list.section.body.querySelector(".ve-details-array-item .ve-details-icon-button"));
    expect(changes.at(-1)).toEqual(["b", ""]);
    click(list.section.actions.querySelectorAll("button")[1]);
    expect(changes.at(-1)).toEqual([]);
    expect(list.section.root.querySelector(".ve-details-group-count").textContent).toBe("0 elementos");
  }));

  test("el filtro oculta propiedades, despliega secciones con coincidencias y restaura", () => {
    const memory = new SectionMemory();
    const host = root();
    const general = detailSection(host, { key: "g", title: "General", memory });
    detailRow(general.body, { key: "label", label: "Etiqueta" });
    const paging = detailSection(host, { key: "p", title: "Paginación", open: false, memory });
    detailRow(paging.body, { key: "paginate.pageSize", label: "Tamaño de página" });
    const sections = new Map([[general.root, general], [paging.root, paging]]);
    expect(applyDetailFilter(host, "tamano", sections)).toBe(1);
    expect(general.root.hidden).toBe(true);
    expect(paging.isOpen()).toBe(true);
    expect(memory.isOpen("p", false)).toBe(false);
    applyDetailFilter(host, "", sections);
    expect(general.root.hidden).toBe(false);
    expect(paging.isOpen()).toBe(false);
  });

  test("DetailToolbar crea botones con glifo y se puede desactivar", () => {
    let runs = 0;
    const toolbar = detailToolbar(root(), [
      { id: "run", label: "Ejecutar", glyph: "▶", primary: true, onClick: () => { runs += 1; } },
      { id: "delete", label: "Borrar nodo", glyph: "🗑", warning: true, onClick: () => undefined },
    ]);
    const buttons = toolbar.root.querySelectorAll("button");
    expect(buttons).toHaveLength(2);
    click(buttons[0]);
    expect(runs).toBe(1);
    toolbar.setDisabled("run", true);
    expect(buttons[0].disabled).toBe(true);
  });
});
