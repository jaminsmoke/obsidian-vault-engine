import { Notice } from "obsidian";
import { t } from "../core/i18n";
import { MEMORY_CACHE_TTL_MS } from "../core/runtime/time/limits";
import { toolCatalogKey } from "../integrations/others/composio/tools/catalog-key";
import type { ComposioTool, ComposioToolkitStatus } from "../integrations/others/composio/client";
import type ComposioToolsPlugin from "../main";
import { catalogRequests } from "./catalog-requests";

function fetchTools(plugin: ComposioToolsPlugin): Promise<ComposioTool[]> {
  return catalogRequests(plugin).tools.load(() => toolCatalogKey(plugin.settings), async (assertCurrent) => {
    const tools = await plugin.client.listTools();
    assertCurrent();
    plugin.tools = tools;
    plugin.toolsLoaded = true;
    plugin.toolsAt = Date.now();
    await plugin.persistTools();
    assertCurrent();
    plugin.notifyToolsChanged();
    return tools;
  });
}

export async function refreshTools(this: ComposioToolsPlugin, force = false): Promise<ComposioTool[]> {
  if (force) this.settings.sessionId = "";
  const tools = await fetchTools(this);
  await this.saveSettings();
  new Notice(t("main.toolsAvailable", { count: tools.length }));
  return tools;
}

export async function refreshToolsSilently(this: ComposioToolsPlugin): Promise<void> {
  await fetchTools(this).catch(() => {
    // Si sigue vigente, la copia cacheada se puede mostrar mientras falla la red.
  });
}

export async function loadToolkits(this: ComposioToolsPlugin, force = false): Promise<ComposioToolkitStatus[]> {
  const fetch = () => catalogRequests(this).toolkits.load(() => this.client.accountScope, async (assertCurrent) => {
    const toolkits = await this.client.listToolkits();
    assertCurrent();
    this.toolkits = toolkits;
    this.toolkitsLoaded = true;
    this.toolkitsAt = Date.now();
    await this.persistToolkits();
    assertCurrent();
    this.notifyToolkitsChanged();
    return toolkits;
  });
  if (!force && this.toolkitsLoaded) {
    if (Date.now() - this.toolkitsAt > MEMORY_CACHE_TTL_MS) void fetch().catch(() => {});
    return this.toolkits;
  }
  return fetch();
}
