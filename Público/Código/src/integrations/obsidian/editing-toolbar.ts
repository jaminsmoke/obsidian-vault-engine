import { t } from "../../core/i18n";
import { commandId } from "../../core/plugin-identity";
import { FRAME_COMMANDS } from "../../modules/documents/insertion/frame-commands";

export type ToolbarCommand = {
  id: string;
  name: string;
  icon?: string;
  SubmenuCommands?: ToolbarCommand[];
};

type ToolbarSettings = {
  menuCommands?: ToolbarCommand[];
  followingCommands?: ToolbarCommand[];
  topCommands?: ToolbarCommand[];
  fixedCommands?: ToolbarCommand[];
  mobileCommands?: ToolbarCommand[];
  [key: string]: unknown;
};

type ToolbarPlugin = {
  settings?: ToolbarSettings;
  saveSettings?: () => Promise<void>;
};

type AppWithPlugins = {
  plugins?: {
    plugins?: Record<string, unknown>;
  };
};

const MENU_ID = "SubmenuCommands-composio";
const GROUPS = [
  "menuCommands",
  "followingCommands",
  "topCommands",
  "fixedCommands",
  "mobileCommands",
] as const;

/** Menú «Composio» que se inyecta en Editing Toolbar. */
export function composioMenu(): ToolbarCommand {
  return {
    id: MENU_ID,
    name: "Composio",
    icon: "puzzle",
    SubmenuCommands: [
      {
        id: commandId("insert-frame"),
        name: t("cmd.insertFrame"),
        icon: "puzzle",
      },
      ...FRAME_COMMANDS.map((command) => ({
        id: commandId(`insert-frame-${command.type}`),
        name: t("cmd.insertFrameType", { type: t(command.nameKey) }),
        icon: command.icon,
      })),
    ],
  };
}

function toolbarOf(app: unknown): ToolbarPlugin | null {
  if (typeof app !== "object" || app === null) return null;
  const manager = (app as AppWithPlugins).plugins;
  const plugin = manager?.plugins?.["editing-toolbar"];
  if (typeof plugin !== "object" || plugin === null) return null;
  const toolbar = plugin as ToolbarPlugin;
  if (!toolbar.settings || typeof toolbar.settings !== "object") return null;
  return toolbar;
}

function groups(settings: ToolbarSettings): ToolbarCommand[][] {
  const out: ToolbarCommand[][] = [];
  for (const key of GROUPS) {
    const value = settings[key];
    if (Array.isArray(value)) out.push(value);
  }
  return out;
}

async function save(toolbar: ToolbarPlugin): Promise<void> {
  if (typeof toolbar.saveSettings !== "function") return;
  await Reflect.apply(toolbar.saveSettings, toolbar, []);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("editingToolbar-NewCommand"));
  }
}

/** Añade o actualiza el submenú Composio en todas las barras de Editing Toolbar. */
export async function syncEditingToolbar(app: unknown): Promise<boolean> {
  const toolbar = toolbarOf(app);
  if (!toolbar?.settings) return false;
  const menu = composioMenu();
  const serialized = JSON.stringify(menu);
  let changed = false;
  for (const group of groups(toolbar.settings)) {
    const index = group.findIndex((command) => command?.id === MENU_ID);
    if (index >= 0) {
      if (JSON.stringify(group[index]) === serialized) continue;
      group[index] = menu;
      changed = true;
    } else {
      group.push(menu);
      changed = true;
    }
  }
  if (changed) await save(toolbar);
  return true;
}

/** Quita el submenú Composio al descargar el plugin. */
export async function removeEditingToolbarMenu(app: unknown): Promise<boolean> {
  const toolbar = toolbarOf(app);
  if (!toolbar?.settings) return false;
  let changed = false;
  for (const group of groups(toolbar.settings)) {
    for (let index = group.length - 1; index >= 0; index--) {
      if (group[index]?.id === MENU_ID) {
        group.splice(index, 1);
        changed = true;
      }
    }
  }
  if (changed) await save(toolbar);
  return true;
}
