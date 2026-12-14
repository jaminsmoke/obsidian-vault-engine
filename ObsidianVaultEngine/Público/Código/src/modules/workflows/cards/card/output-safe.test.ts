import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { prettyJson } from "../../../../core/data/json";
import type { PrintNode } from "../../kismet/nodes/types";
import { WorkflowOutput } from "./output";

type Options = { cls?: string; text?: string; attr?: Record<string, string>; href?: string };

/** Nodo mínimo con los ayudantes de Obsidian que usa la vista (createEl, setText…). */
class FakeElement {
  children: FakeElement[] = [];
  text = "";
  disabled = false;
  scrollTop = 0;
  onclick: (() => void) | null = null;
  ownerDocument = { activeElement: null };
  constructor(readonly tag: string, readonly cls = "", private readonly failOn?: string) {}
  createEl(tag: string, options: Options = {}): FakeElement {
    if (tag === this.failOn) throw new Error("pintura rota");
    const child = new FakeElement(tag, options.cls ?? "", this.failOn);
    child.text = options.text ?? "";
    this.children.push(child);
    return child;
  }
  createDiv(options: Options = {}): FakeElement { return this.createEl("div", options); }
  createSpan(options: Options = {}): FakeElement { return this.createEl("span", options); }
  setText(text: string): void { this.text = text; }
  empty(): void { this.children = []; }
  focus(): void { /* sin foco en la prueba */ }
  all(): string { return [this.text, ...this.children.map((child) => child.all())].join("\n"); }
  find(cls: string): FakeElement | undefined {
    if (this.cls.split(" ").includes(cls)) return this;
    for (const child of this.children) {
      const found = child.find(cls);
      if (found) return found;
    }
    return undefined;
  }
}

const print = (partial: Partial<PrintNode> = {}): PrintNode => ({ type: "print", id: "p", format: "auto", columns: [], ...partial });

function paint(data: unknown, node: PrintNode = print(), failOn?: string): FakeElement {
  const root = new FakeElement("div", "", failOn);
  const output = new WorkflowOutput();
  withLocale("es", () => {
    output.render(root as unknown as HTMLElement, { status: "done", count: 1, result: { node, data } });
  });
  return root;
}

describe("Print y Return pintan cualquier valor sin romperse (P259)", () => {
  test("un objeto JSON se ve exactamente igual que antes", () => {
    const data = { a: 1, b: ["x", { c: true }] };
    expect(paint(data).find("ve-workflow-payload")?.text).toBe(prettyJson(data));
    expect(paint("hola").find("ve-workflow-payload")?.text).toBe("hola");
  });

  test("objetos circulares y profundos", () => {
    const loop: Record<string, unknown> = { a: 1 };
    loop.self = loop;
    expect(paint(loop).all()).toContain('"self": "[circular]"');
    let deep: unknown = 0;
    for (let level = 0; level < 40; level++) deep = { deep };
    expect(paint(deep).all()).toContain("[…]");
  });

  test("tabla con filas circulares y valores raros", () => {
    const row: Record<string, unknown> = { name: "a", big: BigInt(5) };
    row.me = row;
    const text = paint([row, { name: "b", big: Number.NaN, me: () => 1 }]).all();
    expect(text).toContain("5n");
    expect(text).toContain("NaN");
    expect(text).toContain("[circular]");
  });

  test("texto con HTML o Markdown se muestra literal", () => {
    const hostile = "<script>alert(1)</script> **negrita** [[Nota]]";
    expect(paint(hostile).find("ve-workflow-payload")?.text).toBe(hostile);
  });

  test("un fallo al pintar deja un aviso en vez de romper la vista", () => {
    const root = paint({ a: 1 }, print(), "pre");
    const warning = root.find("ve-block-error");
    expect(warning?.text).toBe("No se pudo mostrar este resultado: pintura rota");
  });
});
