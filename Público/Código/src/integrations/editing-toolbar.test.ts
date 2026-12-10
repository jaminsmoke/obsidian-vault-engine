import { describe, expect, test } from "bun:test";
import {
  composioMenu,
  removeEditingToolbarMenu,
  syncEditingToolbar,
} from "./editing-toolbar";

function appWith(settings: Record<string, unknown>) {
  let saves = 0;
  return {
    app: {
      plugins: {
        plugins: {
          "editing-toolbar": {
            settings,
            saveSettings: async () => { saves += 1; },
          },
        },
      },
    },
    saves: () => saves,
  };
}

describe("composioMenu", () => {
  test("incluye el comando genérico y los nueve tipos", () => {
    const menu = composioMenu();
    expect(menu.id).toBe("SubmenuCommands-composio");
    const ids = (menu.SubmenuCommands ?? []).map((command) => command.id);
    expect(ids).toContain("composio-tools:insert-frame");
    expect(ids).toContain("composio-tools:insert-frame-table");
    expect(ids).toContain("composio-tools:insert-frame-form");
    expect(ids).toHaveLength(10);
  });
});

describe("syncEditingToolbar", () => {
  test("añade el submenú a todas las barras y es idempotente", async () => {
    const { app, saves } = appWith({ menuCommands: [], topCommands: [] });
    expect(await syncEditingToolbar(app)).toBe(true);
    const settings = app.plugins.plugins["editing-toolbar"].settings as {
      menuCommands: { id: string }[];
      topCommands: { id: string }[];
    };
    expect(settings.menuCommands.map((command) => command.id)).toContain("SubmenuCommands-composio");
    expect(settings.topCommands.map((command) => command.id)).toContain("SubmenuCommands-composio");
    expect(saves()).toBe(1);

    expect(await syncEditingToolbar(app)).toBe(true);
    expect(saves()).toBe(1);
  });

  test("retira el submenú y no falla sin plugin", async () => {
    const { app, saves } = appWith({ menuCommands: [composioMenu()] });
    expect(await removeEditingToolbarMenu(app)).toBe(true);
    const settings = app.plugins.plugins["editing-toolbar"].settings as {
      menuCommands: { id: string }[];
    };
    expect(settings.menuCommands).toEqual([]);
    expect(saves()).toBe(1);

    expect(await syncEditingToolbar({})).toBe(false);
    expect(await removeEditingToolbarMenu({ plugins: { plugins: {} } })).toBe(false);
  });
});
