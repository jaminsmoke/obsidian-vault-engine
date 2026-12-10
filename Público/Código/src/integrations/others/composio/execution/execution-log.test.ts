import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { ExecutionLog } from "./execution-log";

describe("ExecutionLog", () => {
  test("respeta el límite circular y deja las más nuevas", () => {
    const log = new ExecutionLog(3);
    log.record({ tool: "A", origin: "panel", at: 1 });
    log.record({ tool: "B", origin: "block", at: 2 });
    log.record({ tool: "C", origin: "inline", at: 3 });
    log.record({ tool: "D", origin: "workflow", at: 4 });
    expect(log.size()).toBe(3);
    expect(log.list().map((e) => e.tool)).toEqual(["D", "C", "B"]);
  });

  test("clear vacía el buffer", () => {
    const log = new ExecutionLog();
    log.record({ tool: "X", origin: "panel" });
    log.clear();
    expect(log.size()).toBe(0);
    expect(log.list()).toEqual([]);
  });

  test("toCopyText no incluye rutas de notas", () => {
    withLocale("es", () => {
      const log = new ExecutionLog();
      log.record({
        tool: "GITHUB_GET_A_REPOSITORY",
        origin: "block",
        accountAlias: "trabajo",
        notePath: "Privado/secreto.md",
        at: Date.parse("2026-12-08T12:00:00.000Z"),
      });
      const text = log.toCopyText();
      expect(text).toContain("GITHUB_GET_A_REPOSITORY");
      expect(text).toContain("trabajo");
      expect(text).toContain("bloque");
      expect(text).not.toContain("Privado");
      expect(text).not.toContain("secreto.md");
    });
  });

  test("sin alias usa el marcador de sin cuenta", () => {
    withLocale("en", () => {
      const log = new ExecutionLog();
      log.record({ tool: "T", origin: "panel", at: 1 });
      expect(log.toCopyText()).toContain("no account");
    });
  });
});
