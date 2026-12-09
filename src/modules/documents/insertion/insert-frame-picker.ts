import { Notice } from "obsidian";
import type { ComposioConnectedAccount, ComposioTool } from "../../../core/composio/client";
import { t } from "../../../core/i18n";
import { buildCatalogIndex, lookupEntry } from "../../../core/composio/catalog";
import { errorMessage } from "../../../core/runtime/errors";
import { insertFrameIntoNote } from "./insert-frame";
import { blockOptions } from "../../../core/composio/tools/snippet";
import type ComposioToolsPlugin from "../../../main";
import { WorkflowPicker, type WorkflowChoice } from "../../workspaces/workflows/ui/picker";

/** Abre suggesters tool → tipo de marco e inserta en la nota activa. */
export async function promptInsertFrame(plugin: ComposioToolsPlugin): Promise<void> {
  try {
    if (!plugin.tools.length) {
      if (!plugin.settings.projectApiKey) {
        new Notice(t("docbar.needKey"));
        return;
      }
      new Notice(t("docbar.loadingTools"));
      await plugin.refreshTools(true);
    }
  } catch (error) {
    new Notice(errorMessage(error));
    return;
  }
  if (!plugin.tools.length) {
    new Notice(t("docbar.noTools"));
    return;
  }

  const catalog = await buildCatalogIndex(plugin.app);
  const choices: WorkflowChoice<ComposioTool>[] = plugin.tools.map((tool) => {
    const entry = lookupEntry(catalog, tool);
    const toolkit = tool.toolkit?.slug ?? entry?.toolkit ?? "";
    return {
      value: tool,
      title: entry?.nombre || tool.name || tool.slug,
      detail: toolkit ? `${toolkit} · ${tool.slug}` : tool.slug,
      icon: "puzzle",
    };
  });

  new WorkflowPicker(plugin.app, t("docbar.pickTool"), choices, (tool) => {
    void chooseTypeAndInsert(plugin, tool, catalog);
  }).open();
}

async function chooseTypeAndInsert(
  plugin: ComposioToolsPlugin,
  tool: ComposioTool,
  catalog: Awaited<ReturnType<typeof buildCatalogIndex>>,
): Promise<void> {
  const entry = lookupEntry(catalog, tool);
  const types = blockOptions(entry, tool);
  if (!types.length) {
    new Notice(t("docbar.noFrameTypes"));
    return;
  }

  const insert = async (type: string) => {
    const scopeAtStart = plugin.client.accountScope;
    let accountId: string | undefined;
    try {
      accountId = await resolveAccountId(plugin, tool, entry?.toolkit);
    } catch (error) {
      new Notice(errorMessage(error));
      return;
    }
    await insertFrameIntoNote({
      app: plugin.app,
      tool,
      type,
      entry,
      accountId,
      scopeAtStart,
      scopeNow: () => plugin.client.accountScope,
    });
  };

  if (types.length === 1) {
    await insert(types[0]);
    return;
  }

  const typeChoices: WorkflowChoice<string>[] = types.map((type) => ({
    value: type,
    title: type,
    detail: t("docbar.frameType"),
    icon: "file-code",
  }));
  new WorkflowPicker(plugin.app, t("docbar.pickFrameType"), typeChoices, (type) => {
    void insert(type);
  }).open();
}

async function resolveAccountId(
  plugin: ComposioToolsPlugin,
  tool: ComposioTool,
  catalogToolkit?: string,
): Promise<string | undefined> {
  const slug = tool.toolkit?.slug ?? catalogToolkit;
  if (!slug || tool.no_auth) return;
  let accounts: ComposioConnectedAccount[];
  try {
    accounts = await plugin.listConnectedAccounts();
  } catch {
    return;
  }
  const matched = accounts.filter(
    (item) => item.toolkit?.slug?.toLowerCase() === slug.toLowerCase() && item.status === "ACTIVE",
  );
  if (matched.length === 1) return matched[0].id;
  return;
}
