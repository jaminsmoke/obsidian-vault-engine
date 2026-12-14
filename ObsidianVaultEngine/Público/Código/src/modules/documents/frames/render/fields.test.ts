import { describe, expect, test } from "bun:test";
import { fieldDisplay } from "./fields";

const data = {
  name: "Ana",
  url: "https://example.test/ana",
  malo: "javascript:alert(1)",
  nested: { valor: 7 },
};

describe("fieldDisplay", () => {
  test("lee un path simple", () => {
    expect(fieldDisplay({ path: "name" }, data)).toEqual({
      text: "Ana",
      raw: "Ana",
      empty: false,
      href: null,
    });
  });

  test("aplica prefijo y sufijo", () => {
    expect(fieldDisplay({ path: "name", prefix: "[", suffix: "]" }, data).text).toBe(
      "[Ana]",
    );
  });

  test("usa template si existe", () => {
    expect(
      fieldDisplay({ path: "name", template: "{{name}} ({{nested.valor}})" }, data).text,
    ).toBe("Ana (7)");
  });

  test("marca vacíos para undefined, null y cadena vacía", () => {
    expect(fieldDisplay({ path: "nada" }, data).empty).toBe(true);
    expect(fieldDisplay({ path: "nested.nada" }, data).empty).toBe(true);
    expect(fieldDisplay({ path: "vacio" }, { vacio: "" }).empty).toBe(true);
    expect(fieldDisplay({ path: "vacio" }, { vacio: "" }).text).toBe("");
  });

  test("resuelve un enlace seguro", () => {
    expect(fieldDisplay({ path: "url" }, data).href).toBe("https://example.test/ana");
  });

  test("hrefPath manda sobre el valor", () => {
    expect(fieldDisplay({ path: "name", hrefPath: "url" }, data).href).toBe(
      "https://example.test/ana",
    );
  });

  test("rechaza enlaces no http", () => {
    expect(fieldDisplay({ path: "malo" }, data).href).toBeNull();
  });

  test("objetos se muestran como JSON", () => {
    expect(fieldDisplay({ path: "nested" }, data).text).toContain('"valor": 7');
  });
});
