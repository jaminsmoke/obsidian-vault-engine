import { SearchComponent, setIcon } from "obsidian";
import type { ComposioTool, ComposioToolkitStatus } from "../../../integrations/others/composio/client";
import { t } from "../../../core/i18n";
import type { ToolsPanel } from "./panel";
import { formatCatalogTime } from "./helpers";

export {
  accountLabel,
  accountsFor,
  accountSelectionKey,
  connectedCount,
  ensureAccounts,
  isConnected,
} from "./connections-accounts";
export {
  ensureConnectedToolkits,
  ensureToolkits,
  refreshToolkits,
  scheduleRemoteSearch,
} from "./connections-fetch";
export { connectToolkit, renderToolkit } from "./connections-toolkit";

/**
 * Error de carga limpio (P236): título traducido, detalle técnico atenuado y
 * acceso directo a Conexión junto a «Reintentar».
 */
function renderLoadError(
  panel: ToolsPanel,
  list: HTMLElement,
  detail: string,
  retry: () => void,
): void {
  const box = list.createDiv({ cls: "ve-load-error" });
  const title = box.createDiv({ cls: "ve-load-error-title" });
  setIcon(title.createSpan({ cls: "ve-load-error-icon" }), "alert-triangle");
  title.createSpan({ text: t("conn.loadErrorTitle") });
  box.createDiv({ cls: "ve-load-error-body", text: t("conn.loadErrorHint") });
  box.createEl("code", { cls: "ve-load-error-detail", text: detail });
  const actions = box.createDiv({ cls: "ve-actions" });
  const again = actions.createEl("button", { text: t("conn.retry") });
  again.onclick = retry;
  const connection = actions.createEl("button", {
    text: t("view.openConnectionSettings"),
    cls: "mod-cta",
  });
  connection.onclick = () => panel.plugin.openSettingsSection("connection");
}

export function renderConnections(
  this: ToolsPanel,
  root: HTMLElement,
  chrome: HTMLElement = root,
): void {
  if (!this.toolkitsLoaded && this.plugin.toolkitsLoaded) {
    this.toolkits = this.plugin.toolkits;
    this.toolkitsLoaded = true;
  }
  const connected = this.connectedCount();
  const summary = chrome.createDiv({ cls: "ve-summary" });
  const failed = this.toolkitFilter === "connected" ? this.connectedError : this.toolkitError;
  if (failed) {
    // P236: con error no se queda «Consultando…» a la vez que el aviso rojo.
    summary.setText(t("conn.errorSummary"));
  } else if (this.toolkitsLoaded) {
    const updated = formatCatalogTime(this.plugin.toolkitsUpdatedAt);
    summary.setText(
      t("conn.summary", { connected, total: this.toolkits.length }) +
        (updated ? ` · ${updated}` : ""),
    );
  } else {
    summary.setText(t("conn.loadingSummary"));
  }

  const subtabs = chrome.createDiv({ cls: "ve-subtabs" });
  const allTab = subtabs.createEl("button", {
    cls: "ve-subtab" + (this.toolkitFilter === "all" ? " is-active" : ""),
    text: this.toolkitsLoaded
      ? t("conn.tabAllCount", { count: this.toolkits.length })
      : t("conn.tabAll"),
  });
  allTab.onclick = () => {
    if (this.toolkitFilter === "all") return;
    this.toolkitFilter = "all";
    void this.render();
  };
  const connectedTab = subtabs.createEl("button", {
    cls: "ve-subtab" + (this.toolkitFilter === "connected" ? " is-active" : ""),
    text:
      this.connectedLoaded || this.toolkitsLoaded
        ? t("conn.tabConnectedCount", { count: connected })
        : t("conn.tabConnected"),
  });
  connectedTab.onclick = () => {
    if (this.toolkitFilter === "connected") return;
    this.toolkitFilter = "connected";
    void this.render();
  };

  const searchWrap = chrome.createDiv({ cls: "ve-search-wrap" });
  const search = new SearchComponent(searchWrap);
  search.setPlaceholder(t("conn.searchPlaceholder"));
  search.inputEl.setAttribute("aria-label", t("conn.searchLabel"));
  search.setValue(this.toolkitSearch);
  search.onChange((value) => {
    this.toolkitSearch = value;
    this.visibleToolkits = 100;
    paint();
    this.scheduleRemoteSearch();
  });
  this.connectionStatusEl = searchWrap.createDiv({ cls: "ve-list-status" });

  const list = root.createDiv({ cls: "ve-connections ve-tools-list" });

  const paint = (): void => {
    this.repaintConnections = paint;
    list.empty();
    if (this.toolkitError) {
      renderLoadError(this, list, this.toolkitError, () => void this.refreshToolkits());
      return;
    }
    if (this.toolkitFilter === "connected" && !this.connectedLoaded) {
      if (this.connectedError) {
        renderLoadError(this, list, this.connectedError, () =>
          void this.ensureConnectedToolkits(true),
        );
      } else {
        list.createDiv({ text: t("conn.checkingConnected"), cls: "ve-hint" });
      }
      return;
    }
    if (this.toolkitFilter === "all" && !this.toolkitsLoaded) {
      list.createDiv({ text: t("conn.loadingApps"), cls: "ve-hint" });
      return;
    }

    const query = this.toolkitSearch.trim().toLowerCase();
    const remoteQuery = this.toolkitSearch.trim();
    const base =
      this.toolkitFilter === "connected" ? this.connectedToolkits : this.toolkits;
    const local = base.filter((toolkit) => {
      if (!query) return true;
      return `${toolkit.name} ${toolkit.slug}`.toLowerCase().includes(query);
    });
    // Coincidencias del servidor (nombre, slug o descripción) que el filtro
    // local no mostró todavía, aunque ya estuvieran precargadas.
    const shownSlugs = new Set(local.map((toolkit) => toolkit.slug));
    const remoteExtra =
      this.toolkitFilter === "all" &&
      remoteQuery.length >= 2 &&
      this.remoteQuery === remoteQuery
        ? this.remoteToolkits.filter((toolkit) => !shownSlugs.has(toolkit.slug))
        : [];
    const filtered = [...local, ...remoteExtra];
    if (filtered.length === 0) {
      if (this.remoteLoading) {
        list.createDiv({ text: t("conn.searchingCatalog"), cls: "ve-hint" });
        return;
      }
      if (this.toolkitFilter === "connected" && !query) {
        list.createDiv({
          text: t("conn.noneConnected"),
          cls: "ve-empty-inline",
        });
        const browse = list.createEl("button", { text: t("conn.browseAll") });
        browse.onclick = () => {
          this.toolkitFilter = "all";
          void this.render();
        };
      } else {
        list.createDiv({ text: t("common.noResults"), cls: "ve-empty-inline" });
      }
      return;
    }

    const rank = (toolkit: ComposioToolkitStatus): number => {
      if (this.isConnected(toolkit)) return 0;
      if (toolkit.is_no_auth) return 2;
      return 1;
    };
    const sorted = [...filtered].sort(
      (a, b) => rank(a) - rank(b) || (a.name || a.slug).localeCompare(b.name || b.slug),
    );
    const visible = sorted.slice(0, this.visibleToolkits);
    const toolsByToolkit = new Map<string, ComposioTool[]>();
    for (const tool of this.tools) {
      const slug = tool.toolkit?.slug;
      if (!slug) continue;
      const group = toolsByToolkit.get(slug);
      if (group) group.push(tool);
      else toolsByToolkit.set(slug, [tool]);
    }
    for (const toolkit of visible) {
      this.renderToolkit(list, toolkit, paint, toolsByToolkit.get(toolkit.slug) ?? []);
    }
    if (!this.connectionStatusEl) return;
    this.connectionStatusEl.empty();
    if (sorted.length > visible.length) {
      this.connectionStatusEl.createSpan({
        text: t("conn.showing", { shown: visible.length, total: sorted.length }),
      });
      const more = this.connectionStatusEl.createEl("button", {
        cls: "ve-ghost-button",
        text: t("conn.showMore"),
      });
      more.onclick = () => {
        this.visibleToolkits += 100;
        paint();
      };
    } else if (sorted.length > 20 && !remoteQuery) {
      this.connectionStatusEl.setText(t("conn.appsCount", { count: sorted.length }));
    }
    if (remoteQuery.length >= 2) {
      const remoteLabel = this.remoteLoading
        ? t("conn.searchingCatalogShort")
        : remoteExtra.length > 0
          ? t("conn.fromFullCatalog", { count: remoteExtra.length })
          : "";
      if (remoteLabel) {
        this.connectionStatusEl.createSpan({ text: remoteLabel, cls: "ve-hint" });
      }
    }
  };

  paint();

  if (this.toolkitFilter === "connected" && !this.connectedLoaded && !this.connectedLoading) {
    void this.ensureConnectedToolkits();
  } else if (!this.toolkitsLoaded && !this.toolkitsLoading) {
    void this.ensureToolkits().then(() => {
      void this.render();
    });
  }
  if (this.accountsScope !== this.plugin.client.accountScope && !this.accountsRequest) {
    void this.ensureAccounts().then(() => this.repaintConnections?.());
  }
}
