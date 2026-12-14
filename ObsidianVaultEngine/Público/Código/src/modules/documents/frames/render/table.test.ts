import { describe, expect, test } from "bun:test";
import { tableWindow } from "./table";

const items = Array.from({ length: 25 }, (_, index) => index);

describe("tableWindow", () => {
  test("sin paginación devuelve todas las filas", () => {
    expect(tableWindow(items, {}, 1)).toEqual({
      pageSize: 0,
      pageCount: 1,
      currentPage: 1,
      rows: items,
    });
  });

  test("con varias páginas usa 10 por defecto", () => {
    const result = tableWindow(items, { pages: 3 }, 2);
    expect(result.pageSize).toBe(10);
    expect(result.pageCount).toBe(3);
    expect(result.currentPage).toBe(2);
    expect(result.rows).toEqual([10, 11, 12, 13, 14, 15, 16, 17, 18, 19]);
  });

  test("respeta pageSize explícito", () => {
    const result = tableWindow(items, { pageSize: 5 }, 3);
    expect(result.pageCount).toBe(5);
    expect(result.rows).toEqual([10, 11, 12, 13, 14]);
  });

  test("ajusta la página al rango válido", () => {
    expect(tableWindow(items, { pageSize: 10 }, 0).currentPage).toBe(1);
    expect(tableWindow(items, { pageSize: 10 }, 99).currentPage).toBe(3);
    expect(tableWindow(items, { pageSize: 10 }, 99).rows).toEqual([20, 21, 22, 23, 24]);
  });

  test("limita pageSize a 200 y nunca es negativo", () => {
    expect(tableWindow(items, { pageSize: 500 }, 1).pageSize).toBe(200);
    expect(tableWindow(items, { pageSize: -3 }, 1).pageSize).toBe(0);
  });

  test("una lista vacía sigue dando una página", () => {
    expect(tableWindow([], { pages: 2 }, 1)).toEqual({
      pageSize: 10,
      pageCount: 1,
      currentPage: 1,
      rows: [],
    });
  });
});
