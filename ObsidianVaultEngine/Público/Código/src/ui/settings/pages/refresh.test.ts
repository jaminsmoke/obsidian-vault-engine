import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { refreshSettingsPage } from "./refresh";

describe("refresco de Ajustes tras instalar un plugin (P187)", () => {
  test("el helper repinta con update(), no con display()", () => {
    const calls: string[] = [];
    const tab = {
      update: () => calls.push("update"),
      display: () => calls.push("display"),
    };
    refreshSettingsPage(tab);
    expect(calls).toEqual(["update"]);
  });

  test("Integraciones refresca con el helper y no llama a display()", () => {
    const source = readFileSync(join(import.meta.dir, "integrations.ts"), "utf8");
    expect(source).not.toMatch(/tab\.display\(\)/);
    expect(source).toContain("refreshSettingsPage(tab)");
  });

  test("el consentimiento en lote refresca la página al terminar", () => {
    const source = readFileSync(
      join(import.meta.dir, "../../recommended-plugins.ts"),
      "utf8",
    );
    expect(source).toContain("this.onFinished?.()");
  });
});
