import { describe, expect, test } from "bun:test";
import { barPercent, lineCoordinates } from "./chart";

describe("lineCoordinates", () => {
  test("dos puntos ocupan los extremos", () => {
    expect(lineCoordinates([{ label: "a", value: 0 }, { label: "b", value: 10 }])).toBe(
      "0.00,28.00 100.00,2.00",
    );
  });

  test("un solo punto se coloca al inicio", () => {
    expect(lineCoordinates([{ label: "a", value: 5 }])).toBe("0.00,28.00");
  });

  test("valores iguales no dividen por cero", () => {
    expect(
      lineCoordinates([
        { label: "a", value: 4 },
        { label: "b", value: 4 },
        { label: "c", value: 4 },
      ]),
    ).toBe("0.00,28.00 50.00,28.00 100.00,28.00");
  });

  test("tres puntos reparten el ancho", () => {
    const coords = lineCoordinates([
      { label: "a", value: 0 },
      { label: "b", value: 50 },
      { label: "c", value: 100 },
    ]).split(" ");
    expect(coords).toHaveLength(3);
    expect(coords[1]).toBe("50.00,15.00");
  });
});

describe("barPercent", () => {
  test("calcula el porcentaje sobre el máximo", () => {
    expect(barPercent(5, 10)).toBe(50);
    expect(barPercent(10, 10)).toBe(100);
  });

  test("nunca baja de cero", () => {
    expect(barPercent(-2, 10)).toBe(0);
  });

  test("un máximo no positivo da cero", () => {
    expect(barPercent(5, 0)).toBe(0);
    expect(barPercent(5, -1)).toBe(0);
  });
});
