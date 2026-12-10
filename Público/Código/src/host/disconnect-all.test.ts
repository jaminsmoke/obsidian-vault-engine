import { describe, expect, mock, test } from "bun:test";
import { DEFAULT_SETTINGS } from "../integrations/others/composio/settings/default-settings";
import type ComposioToolsPlugin from "../main";
import { disconnectAllLocal } from "./disconnect-all";

function fakePlugin(cleared = true) {
  const saveSettings = mock(async () => {});
  const resetSession = mock(() => {});
  const clearBlockCache = mock(() => {});
  const clearCaches = mock(async () => {});
  const invalidateToolkits = mock(() => {});
  const invalidateTools = mock(() => {});
  const setProjectApiKey = mock(async () => cleared);
  const tool = { slug: "GMAIL_GET", name: "GMAIL_GET", description: "" };
  const plugin = {
    settings: {
      ...DEFAULT_SETTINGS,
      userId: "jorgemd",
      sessionId: "session_1",
      executionSessionId: "exec_1",
      executionPolicyHash: "hash",
    },
    tools: [tool],
    toolsLoaded: true,
    setProjectApiKey,
    client: { resetSession },
    clearBlockCache,
    clearCaches,
    invalidateToolkits,
    invalidateTools,
    saveSettings,
  } as unknown as ComposioToolsPlugin;
  return {
    plugin,
    tool,
    spies: {
      saveSettings,
      resetSession,
      clearBlockCache,
      clearCaches,
      invalidateToolkits,
      invalidateTools,
      setProjectApiKey,
    },
  };
}

describe("disconnectAllLocal", () => {
  test("vacía clave, sesiones, tools y cachés", async () => {
    const { plugin, spies } = fakePlugin(true);
    await disconnectAllLocal.call(plugin);

    expect(spies.setProjectApiKey).toHaveBeenCalledWith("");
    expect(spies.resetSession).toHaveBeenCalledTimes(1);
    expect(plugin.settings.userId).toBe(DEFAULT_SETTINGS.userId);
    expect(plugin.settings.sessionId).toBe("");
    expect(plugin.settings.executionSessionId).toBe("");
    expect(plugin.settings.executionPolicyHash).toBe("");
    expect(plugin.tools).toEqual([]);
    expect(plugin.toolsLoaded).toBe(false);
    expect(spies.clearBlockCache).toHaveBeenCalledTimes(1);
    expect(spies.clearCaches).toHaveBeenCalledTimes(1);
    expect(spies.invalidateToolkits).toHaveBeenCalledTimes(1);
    expect(spies.invalidateTools).toHaveBeenCalledTimes(1);
    expect(spies.saveSettings).toHaveBeenCalledTimes(1);
  });

  test("si no se puede borrar la clave no toca nada más", async () => {
    const { plugin, tool, spies } = fakePlugin(false);
    await disconnectAllLocal.call(plugin);

    expect(spies.setProjectApiKey).toHaveBeenCalledWith("");
    expect(spies.resetSession).not.toHaveBeenCalled();
    expect(plugin.settings.userId).toBe("jorgemd");
    expect(plugin.tools).toEqual([tool]);
    expect(spies.saveSettings).not.toHaveBeenCalled();
  });
});
