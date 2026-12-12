// @ts-nocheck — happy-dom vs lib.dom tipados en el mismo proyecto de tsc.
import { Window } from "happy-dom";
import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../core/i18n";
import { detailArray } from "./array";
import { numberControl, textControl, weekdaysControl } from "./controls";
import { applyDetailFilter } from "./filter";
import { detailBlock } from "./block";
import { detailInfo, detailNote, detailRow } from "./row";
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
    expect(row.root.querySelector(".ve-details-reset")).toBeNull();
    value = 20;
    row.refresh();
    const reset = row.root.querySelector(".ve-details-reset");
    // `↩` dentro de la celda de valor, al final; nunca como tercera columna.
    expect(reset.parentElement).toBe(row.value);
    expect(row.value.lastElementChild).toBe(reset);
    expect(row.root.children).toHaveLength(2);
    click(reset);
    row.refresh();
    expect(row.root.querySelector(".ve-details-reset")).toBeNull();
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

  test("DetailArray: cabecera en la rejilla, Index [ n ], añade, quita y vacía", () => withLocale("es", () => {
    const changes: string[][] = [];
    const host: HTMLElement = root();
    const list = detailArray(host, {
      key: "print:columns", title: "Columnas", items: ["a", "b"], create: () => "", memory: new SectionMemory(),
      render: (item, value) => { const input = textControl(item.value, { value }); return () => input.get(); },
      onChange: (items) => changes.push(items),
    });
    const header = list.block.header.root;
    expect(header.classList.contains("ve-details-row")).toBe(true);
    expect([...header.children].map((cell: HTMLElement) => cell.className)).toEqual([
      "ve-details-prop-label", "ve-details-prop-value",
    ]);
    expect(header.querySelector(".ve-details-array-count").textContent).toBe("2 elementos");
    expect([...host.querySelectorAll(".ve-details-array-index")].map((cell: HTMLElement) => cell.textContent)).toEqual(["Index [ 0 ]", "Index [ 1 ]"]);
    click(header.querySelector('[data-array-action="add"]'));
    expect(list.size()).toBe(3);
    expect(changes).toEqual([]);
    click(host.querySelector(".ve-details-array-item .ve-details-icon-button"));
    expect(changes.at(-1)).toEqual(["b", ""]);
    expect(host.querySelector(".ve-details-array-index").textContent).toBe("Index [ 0 ]");
    click(header.querySelector('[data-array-action="clear"]'));
    expect(changes.at(-1)).toEqual([]);
    expect(header.querySelector(".ve-details-array-count").textContent).toBe("0 elementos");
    list.setError("mal");
    expect(header.classList.contains("has-error")).toBe(true);
  }));

  test("DetailArray de structs: subfilas Nombre | Valor sangradas un nivel", () => withLocale("es", () => {
    const host: HTMLElement = root();
    const list = detailArray(host, {
      key: "event:inputs", title: "Parámetros", items: [{ name: "n", type: "number" }], create: () => ({ name: "", type: "text" }),
      memory: new SectionMemory(), indexLabel: (item, index) => item.name || `[${index}]`,
      render: (item, value) => {
        const name = textControl(item.field("Nombre", "name"), { value: value.name });
        const type = textControl(item.field("Tipo", "type"), { value: value.type });
        return () => ({ name: name.get(), type: type.get() });
      },
      onChange: () => undefined,
    });
    expect(list.block.children.dataset.depth).toBe("1");
    const fields = [...host.querySelectorAll(".ve-details-array-field")]
      .map((row: HTMLElement) => `${row.dataset.detailLabel}@${row.parentElement?.dataset.depth}:${row.children.length}`);
    expect(fields).toEqual(["Nombre@2:2", "Tipo@2:2"]);
    expect(host.querySelector(".ve-details-array-index").textContent).toBe("n");
  }));

  test("las filas tienen exactamente dos columnas y las notas una celda a todo el ancho", () => {
    const host: HTMLElement = root();
    detailRow(host, { key: "limit" });
    detailInfo(host, { key: "type", label: "Tipo", text: "Llamada · Herramienta" });
    detailNote(host, "Ayuda");
    const lanes = [...host.querySelectorAll(".ve-details-row")]
      .map((row: HTMLElement) => [...row.children].map((cell: HTMLElement) => cell.className).join(" | "));
    const lane = "ve-details-prop-label | ve-details-prop-value";
    expect(lanes).toEqual([lane, lane]);
    // Las notas ocupan todo el ancho: una sola celda, sin carril de nombre vacío.
    const note = host.querySelector(".ve-details-note-row");
    expect(note.classList.contains("ve-details-row")).toBe(false);
    expect([...note.children].map((cell: HTMLElement) => cell.className)).toEqual(["ve-details-hint"]);
    expect(host.querySelector(".is-readonly .ve-details-readonly").textContent).toBe("Llamada · Herramienta");
    expect(host.querySelector(".ve-details-prop-label").title).toContain("limit");
  });

  test("DetailBlock pliega y el filtro abre el bloque con coincidencias sin recordarlo", () => {
    const memory = new SectionMemory();
    const host: HTMLElement = root();
    const section = detailSection(host, { key: "s", title: "Datos", memory });
    const block = detailBlock(section.body, { key: "tool:paginate", label: "Paginación", open: false, memory });
    detailRow(block.children, { key: "paginate.pageSize", label: "Tamaño de página" });
    detailRow(section.body, { key: "limit", label: "Límite" });
    detailNote(section.body, "nota");
    expect(block.children.hidden).toBe(true);
    expect(applyDetailFilter(host, "tamano")).toBe(1);
    expect(block.isOpen()).toBe(true);
    expect(host.querySelector(".ve-details-note-row").hidden).toBe(true);
    expect(memory.isOpen("tool:paginate", false)).toBe(false);
    expect(applyDetailFilter(host, "paginacion")).toBe(1);
    applyDetailFilter(host, "");
    expect(block.isOpen()).toBe(false);
    expect(host.querySelector(".ve-details-note-row").hidden).toBe(false);
  });

  test("el filtro oculta propiedades, despliega secciones con coincidencias y restaura", () => {
    const memory = new SectionMemory();
    const host: HTMLElement = root();
    const general = detailSection(host, { key: "g", title: "General", memory });
    detailRow(general.body, { key: "label", label: "Etiqueta" });
    const paging = detailSection(host, { key: "p", title: "Paginación", open: false, memory });
    detailRow(paging.body, { key: "paginate.pageSize", label: "Tamaño de página" });
    expect(applyDetailFilter(host, "tamano")).toBe(1);
    expect(general.root.hidden).toBe(true);
    expect(paging.isOpen()).toBe(true);
    expect(memory.isOpen("p", false)).toBe(false);
    applyDetailFilter(host, "");
    expect(general.root.hidden).toBe(false);
    expect(paging.isOpen()).toBe(false);
  });

  test("DetailToolbar crea botones con glifo y se puede desactivar", () => {
    let runs = 0;
    const toolbar = detailToolbar(root(), [
      { id: "run", label: "Ejecutar", glyph: "▶", primary: true, onClick: () => { runs += 1; } },
      { id: "delete", label: "Borrar nodo", text: "Borrar", glyph: "🗑", warning: true, onClick: () => undefined },
    ]);
    const buttons = toolbar.root.querySelectorAll("button");
    expect(buttons).toHaveLength(2);
    // Texto corto visible; el nombre completo, en `title` y `aria-label`.
    expect(buttons[1].textContent).toBe("🗑Borrar");
    expect(buttons[1].title).toBe("Borrar nodo");
    expect(buttons[1].getAttribute("aria-label")).toBe("Borrar nodo");
    click(buttons[0]);
    expect(runs).toBe(1);
    toolbar.setDisabled("run", true);
    expect(buttons[0].disabled).toBe(true);
  });
});
