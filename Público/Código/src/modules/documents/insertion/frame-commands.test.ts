import { describe, expect, test } from "bun:test";
import { t, withLocale } from "../../../core/i18n";
import { FRAME_COMMANDS, frameChoice } from "./frame-commands";

describe("FRAME_COMMANDS", () => {
  test("cubre los tipos insertables sin duplicados", () => {
    const types = FRAME_COMMANDS.map((command) => command.type);
    expect(new Set(types).size).toBe(types.length);
    expect(types).toContain("value");
    expect(types).toContain("table");
    expect(types).toContain("form");
    expect(types).toContain("timeline");
  });

  test("cada comando tiene nombre traducido", () => {
    const names = withLocale("es", () => FRAME_COMMANDS.map((command) => t(command.nameKey)));
    expect(names).toContain("tabla");
    expect(names).toContain("formulario");
    expect(names.every(Boolean)).toBe(true);
  });

  test("frameChoice respeta el tipo preferido y avisa si no encaja", () => {
    expect(frameChoice(["value", "table"], "table")).toEqual({ target: "table", offer: [] });
    expect(frameChoice(["value", "table"])).toEqual({ offer: ["value", "table"] });
    expect(frameChoice(["value", "list"], "table")).toEqual({
      offer: ["value", "list"], unsupported: "table",
    });
  });
});
