import { describe, expect, test } from "bun:test";
import { collectionWindow } from "./window";

const items = Array.from({ length: 250 }, (_, index) => index);

describe("collectionWindow", () => {
  test("sin límite usa 50", () => {
    expect(collectionWindow(items)).toHaveLength(50);
  });

  test("recorta al límite indicado", () => {
    expect(collectionWindow(items, 10)).toHaveLength(10);
  });

  test("eleva el mínimo a 1", () => {
    expect(collectionWindow(items, 0)).toEqual([0]);
    expect(collectionWindow(items, -5)).toEqual([0]);
  });

  test("baja el máximo a 200", () => {
    expect(collectionWindow(items, 1000)).toHaveLength(200);
  });

  test("una lista corta se devuelve entera", () => {
    expect(collectionWindow([1, 2, 3], 50)).toEqual([1, 2, 3]);
  });
});
