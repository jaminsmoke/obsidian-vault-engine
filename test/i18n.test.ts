import { afterEach, describe, expect, test } from "bun:test";
import { en } from "../src/i18n/en";
import { es } from "../src/i18n/es";
import { activeLocale, setLocaleOverride, t, withLocale } from "../src/i18n";

afterEach(() => setLocaleOverride(null));

describe("catálogos", () => {
  test("en y es tienen exactamente las mismas claves", () => {
    expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort());
  });

  test("los marcadores {name} coinciden entre idiomas", () => {
    const vars = (text: string): string[] =>
      [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1] ?? "").sort();
    for (const key of Object.keys(en) as Array<keyof typeof en>) {
      expect(vars(es[key])).toEqual(vars(en[key]));
    }
  });
});

describe("activeLocale", () => {
  test("solo existen es y en; lo desconocido cae en en", () => {
    expect(withLocale("es", activeLocale)).toBe("es");
    expect(withLocale("es-ES", activeLocale)).toBe("es");
    expect(withLocale("en", activeLocale)).toBe("en");
    expect(withLocale("fr", activeLocale)).toBe("en");
    expect(withLocale("zh-TW", activeLocale)).toBe("en");
  });
});

describe("t", () => {
  test("traduce según el idioma activo", () => {
    expect(withLocale("en", () => t("common.cancel"))).toBe("Cancel");
    expect(withLocale("es", () => t("common.cancel"))).toBe("Cancelar");
  });

  test("un idioma sin catálogo usa inglés", () => {
    expect(withLocale("de", () => t("common.cancel"))).toBe("Cancel");
  });

  test("interpola {variables} en ambos idiomas", () => {
    expect(withLocale("en", () => t("modal.action.title", { name: "Send" }))).toBe(
      "Run Send?",
    );
    expect(withLocale("es", () => t("modal.action.title", { name: "Enviar" }))).toBe(
      "Ejecutar Enviar?",
    );
  });

  test("interpola varias veces y con números", () => {
    expect(
      withLocale("en", () =>
        t("block.statusItemsPage", { count: 3, page: 1, pages: 2, time: "10:00" }),
      ),
    ).toBe("3 items · page 1 of 2 · 10:00");
  });

  test("las variables no declaradas se dejan intactas", () => {
    expect(withLocale("en", () => t("block.requiredField"))).toBe(
      "Missing required field: {field}",
    );
  });

  test("clave inexistente devuelve la propia clave", () => {
    expect(withLocale("en", () => t("no.such.key" as never))).toBe("no.such.key");
  });

  test("withLocale restaura el idioma anterior", () => {
    setLocaleOverride("es");
    withLocale("en", () => expect(activeLocale()).toBe("en"));
    expect(activeLocale()).toBe("es");
  });
});
