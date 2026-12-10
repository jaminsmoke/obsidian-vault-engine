import { SearchComponent, setIcon } from "obsidian";
import { isSupported, lookupEntry, type CatalogEntry } from "../../../integrations/others/composio/catalog";
import type { ComposioTool } from "../../../integrations/others/composio/client";
import { isWriteTool } from "../../../integrations/others/composio/tools/tool-kind";
import { t } from "../../../core/i18n";
import { errorMessage } from "../../../core/runtime/errors";

const pageSize = 40;

export function renderToolkitToolList(
  parent: HTMLElement, app: string, tools: ComposioTool[], catalog: Map<string, CatalogEntry>,
  loaded: boolean, load: () => Promise<void>,
): void {
  if (!tools.length) {
    const status = parent.createDiv({ cls: "composio-hint", attr: { role: "status" },
      text: t(loaded ? "conn.noToolsForApp" : "conn.toolsLoading") });
    if (!loaded) {
      const button = parent.createEl("button", { text: t("conn.loadTools"), cls: "mod-cta" });
      button.onclick = () => {
        button.disabled = true;
        void load().catch((error: unknown) => status.setText(errorMessage(error))).finally(() => { button.disabled = false; });
      };
    }
    return;
  }

  const search = new SearchComponent(parent.createDiv());
  search.setPlaceholder(t("conn.searchTools"));
  search.inputEl.setAttribute("aria-label", t("conn.searchToolsInApp", { app }));
  const status = parent.createDiv({ cls: "composio-hint", attr: { role: "status" } });
  const results = parent.createDiv({ cls: "composio-toolkit-tool-results" });
  const more = parent.createEl("button", { text: t("conn.showMore"), cls: "composio-ghost-button" });
  const reading = tools.filter((tool) => !isWriteTool(tool));
  const writing = tools.filter(isWriteTool);
  let visible = pageSize;

  const paint = () => {
    const query = search.getValue().trim().toLowerCase();
    const matches = (tool: ComposioTool) => `${tool.name} ${tool.slug}`.toLowerCase().includes(query);
    let remaining = visible;
    let total = 0;
    results.empty();
    for (const [label, group] of [[t("view.kindRead"), reading], [t("view.kindWrite"), writing]] as const) {
      const filtered = query ? group.filter(matches) : group;
      const shown = filtered.slice(0, remaining);
      remaining -= shown.length;
      total += filtered.length;
      if (!shown.length) continue;
      const section = results.createDiv({ cls: "composio-toolkit-tool-kind" });
      section.createDiv({ cls: "composio-toolkit-tool-kind-title", text: `${label} (${filtered.length})` });
      for (const tool of shown) renderTool(section, tool, catalog);
    }
    status.setText(total ? t("conn.showing", { shown: Math.min(visible, total), total }) : t("common.noResults"));
    if (total <= visible && more.ownerDocument.activeElement === more) search.inputEl.focus({ preventScroll: true });
    more.hidden = total <= visible;
  };

  search.onChange(() => { visible = pageSize; paint(); });
  more.onclick = () => { visible += pageSize; paint(); };
  paint();
}

function renderTool(parent: HTMLElement, tool: ComposioTool, catalog: Map<string, CatalogEntry>): void {
  const row = parent.createDiv({ cls: "composio-toolkit-tool-row" });
  const text = row.createDiv({ cls: "composio-tool-text" });
  const nameRow = text.createDiv({ cls: "composio-tool-name" });
  const name = tool.name || tool.slug;
  nameRow.createSpan({ text: name, attr: { title: name } });
  if (isSupported(lookupEntry(catalog, tool))) {
    nameRow.createSpan({ cls: "composio-badge is-gray", text: t("view.documentedBadge") });
  }
  text.createDiv({ text: tool.slug, cls: "composio-tool-meta", attr: { title: tool.slug } });
  if (isWriteTool(tool)) {
    const flag = row.createSpan({ cls: "composio-tool-flag", attr: { title: t("view.writeAction"), "aria-label": t("view.writeAction") } });
    setIcon(flag, "pencil");
  }
}
