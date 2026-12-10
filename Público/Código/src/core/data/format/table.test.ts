import { describe, expect, test } from "bun:test";
import type { ComposioColumn } from "./column";
import { appendDataTable } from "./table";

type FakeElement = {
  tag: string;
  text: string;
  cls?: string;
  href?: string;
  rel?: string;
  children: FakeElement[];
  createEl: (
    tag: string,
    options?: { cls?: string; text?: string; href?: string },
  ) => FakeElement;
  setText: (text: string) => void;
};

function createElement(
  tag: string,
  options: { cls?: string; text?: string; href?: string } = {},
): FakeElement {
  const element: FakeElement = {
    tag,
    text: "",
    children: [],
    createEl: (childTag, childOptions = {}) => {
      const child = createElement(childTag, childOptions);
      element.children.push(child);
      return child;
    },
    setText: (text) => {
      element.text = text;
    },
  };
  if (options.cls) element.cls = options.cls;
  if (options.text) element.text = options.text;
  if (options.href) element.href = options.href;
  return element;
}

function first(element: FakeElement): FakeElement {
  const [child] = element.children;
  if (!child) throw new Error(`Sin hijos en <${element.tag}>`);
  return child;
}

const columns: ComposioColumn[] = [
  { label: "Nombre", path: "name" },
  { path: "age", format: "number" },
  { label: "Abrir", path: "name", link: true },
];

describe("appendDataTable", () => {
  test("pinta cabecera, filas y celdas con formato", () => {
    const root = createElement("div");
    appendDataTable(
      root as unknown as HTMLElement,
      [{ name: "Ana", age: 30 }],
      columns,
    );

    const table = first(root);
    expect(table.tag).toBe("table");
    expect(table.cls).toBe("composio-table");

    const headRow = first(first(table));
    expect(headRow.children.map((cell) => cell.text)).toEqual([
      "Nombre",
      "age",
      "Abrir",
    ]);

    const body = table.children[1];
    if (!body) throw new Error("Sin tbody");
    const row = first(body);
    expect(row.children[0]?.text).toBe("Ana");
    expect(row.children[1]?.text).toBe("30");
  });

  test("usa un enlace seguro cuando la columna lo pide", () => {
    const root = createElement("div");
    appendDataTable(
      root as unknown as HTMLElement,
      [{ name: "Ana" }],
      [{ label: "Abrir", path: "name", link: true }],
      "https://example.test/{{name}}",
    );

    const body = first(root).children[1];
    if (!body) throw new Error("Sin tbody");
    const cell = first(first(body));
    const link = first(cell);
    expect(link.tag).toBe("a");
    expect(link.text).toBe("Ana");
    expect(link.href).toBe("https://example.test/Ana");
    expect(link.rel).toBe("noopener");
  });

  test("un enlace no seguro se queda como texto", () => {
    const root = createElement("div");
    appendDataTable(
      root as unknown as HTMLElement,
      [{ name: "Ana" }],
      [{ label: "Abrir", path: "name", link: true }],
      "javascript:alert(1)",
    );

    const body = first(root).children[1];
    if (!body) throw new Error("Sin tbody");
    const cell = first(first(body));
    expect(cell.children).toHaveLength(0);
    expect(cell.text).toBe("Ana");
  });

  test("sin linkTemplate no crea enlaces aunque la columna los pida", () => {
    const root = createElement("div");
    appendDataTable(
      root as unknown as HTMLElement,
      [{ name: "Ana" }],
      [{ label: "Abrir", path: "name", link: true }],
    );

    const body = first(root).children[1];
    if (!body) throw new Error("Sin tbody");
    const cell = first(first(body));
    expect(cell.children).toHaveLength(0);
    expect(cell.text).toBe("Ana");
  });
});
