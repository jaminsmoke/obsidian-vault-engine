import { describe, expect, test } from "bun:test";
import { planProjectMove, rewriteProjectPaths, stripProjectRoot } from "./move-plan";

describe("mudanza a carpeta real (P274)", () => {
  test("mueve todo menos la configuración y el protocolo", () => {
    const plan = planProjectMove(
      ["config", "project-vault.json", "Público", "Privado", "scripts", "main.js"],
      "Proyecto",
      "config",
    );
    expect(plan.moves).toEqual([
      { from: "Público", to: "Proyecto/Público" },
      { from: "Privado", to: "Proyecto/Privado" },
      { from: "scripts", to: "Proyecto/scripts" },
      { from: "main.js", to: "Proyecto/main.js" },
    ]);
    expect(plan.skipped).toEqual(["config", "project-vault.json"]);
  });

  test("no mueve la propia carpeta destino ni lo que ya está dentro", () => {
    const plan = planProjectMove(["Proyecto", "Proyecto/Privado", "Público"], "Proyecto", "config");
    expect(plan.moves).toEqual([{ from: "Público", to: "Proyecto/Público" }]);
    expect(plan.skipped).toEqual(["Proyecto", "Proyecto/Privado"]);
  });

  test("prefija las rutas de zona de un workflow", () => {
    const text = [
      "workflow: Público/Lógica/GitHub/Flujo",
      "subscriptions: [Privado/Lógica/Notas]",
      "label: Público no es una ruta",
    ].join("\n");
    const out = rewriteProjectPaths(text, ["Privado", "Público"], "Proyecto");
    expect(out).toContain("workflow: Proyecto/Público/Lógica/GitHub/Flujo");
    expect(out).toContain("subscriptions: [Proyecto/Privado/Lógica/Notas]");
    expect(out).toContain("label: Público no es una ruta");
  });

  test("no toca rutas que ya llevan el prefijo ni nombres sueltos", () => {
    const text = "call: Proyecto/Público/Lógica/x\nname: Público";
    expect(rewriteProjectPaths(text, ["Público"], "Proyecto")).toBe(text);
  });
});

describe("deshacer la mudanza (P275)", () => {
  test("quita el prefijo de la carpeta en las rutas", () => {
    const text = "workflow: Proyecto/Privado/Lógica/x\ncall: Proyecto/Público/Lógica/y";
    expect(stripProjectRoot(text, "Proyecto")).toBe("workflow: Privado/Lógica/x\ncall: Público/Lógica/y");
  });

  test("sin carpeta no toca el texto", () => {
    expect(stripProjectRoot("Público/Lógica/x", "")).toBe("Público/Lógica/x");
  });
});
