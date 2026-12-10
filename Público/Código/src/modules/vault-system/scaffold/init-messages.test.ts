import { describe, expect, test } from "bun:test";
import { initReportKey } from "./init-messages";

describe("mensaje del init (P178)", () => {
  test("una bóveda ya inicializada y sin cambios lo dice", () => {
    expect(
      initReportKey({ already: true, created: 0, ignoreUnchanged: true, incomplete: false }),
    ).toBe("vs.init.already");
  });

  test("la primera inicialización y los cambios reales usan el mensaje de hecho", () => {
    expect(
      initReportKey({ already: false, created: 0, ignoreUnchanged: true, incomplete: false }),
    ).toBe("vs.init.done");
    expect(
      initReportKey({ already: true, created: 2, ignoreUnchanged: true, incomplete: false }),
    ).toBe("vs.init.done");
    expect(
      initReportKey({ already: true, created: 0, ignoreUnchanged: false, incomplete: false }),
    ).toBe("vs.init.done");
  });

  test("lo incompleto gana a cualquier otro estado", () => {
    expect(
      initReportKey({ already: true, created: 0, ignoreUnchanged: true, incomplete: true }),
    ).toBe("vs.init.incomplete");
  });
});
