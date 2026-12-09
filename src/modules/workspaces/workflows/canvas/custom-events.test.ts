import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { customEventEntries } from "./custom-events";
import type { WorkflowEntry } from "./locator";

function entry(name: string, index = 0): WorkflowEntry {
  return {
    workflow: `demo.${index}`,
    event: `e${index}`,
    path: `Workspaces/demo/${index}.workflow`,
    kind: "custom",
    name,
  };
}

describe("customEventEntries", () => {
  test("ordena los eventos custom y descarta los que no lo son", () => {
    expect(customEventEntries([
      entry("zeta", 1),
      entry("alfa", 2),
      { ...entry("manual", 3), kind: "manual" },
    ]).map((item) => item.name)).toEqual(["alfa", "zeta"]);
  });

  test("falla si el nombre está repetido", () => {
    withLocale("es", () => {
      expect(() => customEventEntries([entry("revision", 1), entry("revision", 2)]))
        .toThrow("Hay más de un evento custom con el nombre revision.");
    });
  });
});
