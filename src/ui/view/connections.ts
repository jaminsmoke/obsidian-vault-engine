import { Notice, SearchComponent, setIcon } from "obsidian";
import type {
  ComposioConnectedAccount,
  ComposioToolkitStatus,
} from "../../core/composio/client";
import { isWriteTool } from "../../core/composio/tools/tool-kind";
import { t } from "../../core/i18n";
import { isSupported, lookupEntry } from "../../core/composio/catalog";
import { errorMessage } from "../../core/runtime/errors";
import type { ComposioView } from "./tab";
import { formatCatalogTime } from "./helpers";

export function renderConnections(this: ComposioView, root: HTMLElement): void {
  if (!this.toolkitsLoaded && this.plugin.toolkitsLoaded) {
    this.toolkits = this.plugin.toolkits;
    this.toolkitsLoaded = true;
  }
  const connected = this.connectedCount();
  const summary = root.createDiv({ cls: "composio-summary" });
  if (this.toolkitsLoaded) {
    const updated = formatCatalogTime(this.plugin.toolkitsUpdatedAt);
    summary.setText(
      t("conn.summary", { connected, total: this.toolkits.length }) +
        (updated ? ` · ${updated}` : ""),
    );
  } else {
    summary.setText(t("conn.loadingSummary"));
  }

  const subtabs = root.createDiv({ cls: "composio-subtabs" });
  const allTab = subtabs.createEl("button", {
    cls: "composio-subtab" + (this.toolkitFilter === "all" ? " is-active" : ""),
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
    cls: "composio-subtab" + (this.toolkitFilter === "connected" ? " is-active" : ""),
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

  const searchWrap = root.createDiv({ cls: "composio-search-wrap" });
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
  this.connectionStatusEl = searchWrap.createDiv({ cls: "composio-list-status" });

  const list = root.createDiv({ cls: "composio-connections" });

  const paint = (): void => {
    this.repaintConnections = paint;
    list.empty();
    if (this.toolkitError) {
      list.createDiv({ text: this.toolkitError, cls: "composio-block-error" });
      const retry = list.createEl("button", { text: t("conn.retry") });
      retry.onclick = () => void this.refreshToolkits();
      return;
    }
    if (this.toolkitFilter === "connected" && !this.connectedLoaded) {
      if (this.connectedError) {
        list.createDiv({ text: this.connectedError, cls: "composio-block-error" });
        const retry = list.createEl("button", { text: t("conn.retry") });
        retry.onclick = () => void this.ensureConnectedToolkits(true);
      } else {
        list.createDiv({ text: t("conn.checkingConnected"), cls: "composio-hint" });
      }
      return;
    }
    if (this.toolkitFilter === "all" && !this.toolkitsLoaded) {
      list.createDiv({ text: t("conn.loadingApps"), cls: "composio-hint" });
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
        list.createDiv({ text: t("conn.searchingCatalog"), cls: "composio-hint" });
        return;
      }
      if (this.toolkitFilter === "connected" && !query) {
        list.createDiv({
          text: t("conn.noneConnected"),
          cls: "composio-empty-inline",
        });
        const browse = list.createEl("button", { text: t("conn.browseAll") });
        browse.onclick = () => {
          this.toolkitFilter = "all";
          void this.render();
        };
      } else {
        list.createDiv({ text: t("common.noResults"), cls: "composio-empty-inline" });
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
    for (const toolkit of visible) {
      this.renderToolkit(list, toolkit, paint);
    }
    if (!this.connectionStatusEl) return;
    this.connectionStatusEl.empty();
    if (sorted.length > visible.length) {
      this.connectionStatusEl.createSpan({
        text: t("conn.showing", { shown: visible.length, total: sorted.length }),
      });
      const more = this.connectionStatusEl.createEl("button", {
        cls: "composio-ghost-button",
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
        this.connectionStatusEl.createSpan({ text: remoteLabel, cls: "composio-hint" });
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

export function accountsFor(this: ComposioView, slug: string): ComposioConnectedAccount[] {
  if (this.accountsScope !== this.plugin.client.accountScope) return [];
  return this.accounts.filter((account) => account.toolkit?.slug === slug);
}

export function accountLabel(this: ComposioView, account: ComposioConnectedAccount): string {
  return (
    account.alias ||
    account.state?.val?.displayName ||
    account.data?.displayName ||
    account.data?.email ||
    account.id
  );
}

export function accountSelectionKey(this: ComposioView, slug: string): string {
  return JSON.stringify([this.plugin.client.accountScope, slug]);
}

export async function ensureAccounts(this: ComposioView, force = false): Promise<void> {
  const scope = this.plugin.client.accountScope;
  if (!force && this.accountsScope === scope) return;
  if (!force && this.accountsRequest?.scope === scope) return this.accountsRequest.promise;
  const promise = this.plugin.listConnectedAccounts().then((accounts) => {
    if (this.plugin.client.accountScope !== scope || this.accountsRequest?.promise !== promise) return;
    this.accounts = accounts;
    this.accountsScope = scope;
  }).catch(() => {
    if (this.accountsRequest?.promise === promise) this.accountsScope = "";
  }).finally(() => {
    if (this.accountsRequest?.promise === promise) this.accountsRequest = undefined;
  });
  this.accountsRequest = { scope, promise };
  await promise;
}

export function connectedCount(this: ComposioView): number {
  return this.connectedLoaded
    ? this.connectedToolkits.length
    : this.toolkits.filter((toolkit) => this.isConnected(toolkit)).length;
}

export function isConnected(this: ComposioView, toolkit: ComposioToolkitStatus): boolean {
  const account = toolkit.connection?.connected_account ?? toolkit.connected_account ?? null;
  if (!account) return false;
  if (account.status) return account.status === "ACTIVE";
  return toolkit.connection?.is_active ?? true;
}

export function renderToolkit(
  this: ComposioView,
  parent: HTMLElement,
  toolkit: ComposioToolkitStatus,
  repaint: () => void,
): void {
  const details = parent.createEl("details", { cls: "composio-toolkit-details" });
  details.open = this.expandedToolkits.has(toolkit.slug);
  details.addEventListener("toggle", () => {
    if (details.open) this.expandedToolkits.add(toolkit.slug);
    else this.expandedToolkits.delete(toolkit.slug);
  });

  const summary = details.createEl("summary", { cls: "composio-toolkit-summary" });
  const row = summary.createDiv({ cls: "composio-toolkit" });
  const logo = toolkit.meta?.logo;
  const initial = (toolkit.name || toolkit.slug).slice(0, 1).toUpperCase();
  const placeholder = (): HTMLDivElement => {
    const box = createDiv();
    box.className = "composio-toolkit-logo is-placeholder";
    box.setText(initial);
    return box;
  };
  if (logo) {
    const img = row.createEl("img", { cls: "composio-toolkit-logo" });
    img.src = logo;
    img.alt = "";
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.onerror = () => img.replaceWith(placeholder());
  } else {
    row.appendChild(placeholder());
  }

  const info = row.createDiv({ cls: "composio-toolkit-info" });
  info.createDiv({ text: toolkit.name || toolkit.slug, cls: "composio-toolkit-name" });
  const meta = [toolkit.slug];
  if (toolkit.is_no_auth) meta.push(t("conn.noAuthMeta"));
  const toolkitTools = this.tools.filter((tool) => tool.toolkit?.slug === toolkit.slug);
  if (toolkitTools.length > 0) {
    meta.push(t("conn.toolsCount", { count: toolkitTools.length }));
  }
  info.createDiv({ text: meta.join(" · "), cls: "composio-tool-meta" });
  const accounts = this.accountsFor(toolkit.slug);
  if (accounts.length > 0) {
    info.createDiv({
      text: accounts.map((account) => this.accountLabel(account)).join(" · "),
      cls: "composio-toolkit-accounts",
    });
  }

  const action = row.createDiv({ cls: "composio-toolkit-action" });
  // Evita que Conectar/Añadir pliegue el <details>.
  action.addEventListener("click", (event) => event.preventDefault());
  if (toolkit.is_no_auth) {
    action.createSpan({ text: t("conn.noAuthBadge"), cls: "composio-badge is-gray" });
  } else if (this.isConnected(toolkit) || accounts.length > 0) {
    action.createSpan({
      text:
        accounts.length > 1
          ? t("conn.accountsCount", { count: accounts.length })
          : t("view.connectedBadge"),
      cls: "composio-badge is-green",
    });
    const add = action.createEl("button", { text: t("detail.addAccount") });
    add.setAttribute("title", t("detail.addAccountTitle"));
    add.onclick = (event) => {
      event.preventDefault();
      event.stopPropagation();
      void this.connectToolkit(toolkit, action, repaint);
    };
  } else {
    const connect = action.createEl("button", { text: t("modal.connect.button") });
    connect.onclick = (event) => {
      event.preventDefault();
      event.stopPropagation();
      void this.connectToolkit(toolkit, action, repaint);
    };
  }

  const body = details.createDiv({ cls: "composio-toolkit-tools" });
  renderToolkitToolList.call(this, body, toolkitTools);
}

function renderToolkitToolList(
  this: ComposioView,
  parent: HTMLElement,
  tools: ComposioView["tools"],
): void {
  if (!this.plugin.toolsLoaded && !tools.length) {
    parent.createDiv({ text: t("conn.toolsLoading"), cls: "composio-hint" });
    const load = parent.createEl("button", { text: t("conn.loadTools"), cls: "mod-cta" });
    load.onclick = () => {
      void this.plugin.refreshTools(true).then(() => this.repaintConnections?.());
    };
    return;
  }
  if (!tools.length) {
    parent.createDiv({ text: t("conn.noToolsForApp"), cls: "composio-hint" });
    return;
  }

  parent.createDiv({
    text: t("conn.toolsInfoHint"),
    cls: "composio-hint",
  });

  const read = tools.filter((tool) => !isWriteTool(tool));
  const write = tools.filter((tool) => isWriteTool(tool));
  for (const [label, group] of [
    [t("view.kindRead"), read],
    [t("view.kindWrite"), write],
  ] as const) {
    if (!group.length) continue;
    const section = parent.createDiv({ cls: "composio-toolkit-tool-kind" });
    section.createDiv({
      text: `${label} (${group.length})`,
      cls: "composio-toolkit-tool-kind-title",
    });
    for (const tool of group) {
      const row = section.createDiv({ cls: "composio-toolkit-tool-row" });
      const text = row.createDiv({ cls: "composio-tool-text" });
      const nameRow = text.createDiv({ cls: "composio-tool-name" });
      nameRow.createSpan({ text: tool.name || tool.slug });
      if (isSupported(lookupEntry(this.catalog, tool))) {
        nameRow.createSpan({
          cls: "composio-badge is-gray",
          text: t("view.documentedBadge"),
        });
      }
      text.createDiv({ text: tool.slug, cls: "composio-tool-meta" });
      if (isWriteTool(tool)) {
        const flag = row.createSpan({ cls: "composio-tool-flag" });
        setIcon(flag, "pencil");
        flag.setAttribute("aria-label", t("view.writeAction"));
        flag.setAttribute("title", t("view.writeAction"));
      }
    }
  }
}

export async function connectToolkit(
  this: ComposioView,
  toolkit: ComposioToolkitStatus,
  action: HTMLElement,
  repaint: () => void,
): Promise<void> {
  action.empty();
  action.createSpan({ text: t("conn.opening"), cls: "composio-hint" });
  try {
    const accountId = await this.plugin.startToolkitConnection(toolkit.slug);
    action.empty();
    action.createSpan({ text: t("detail.waitingAuth"), cls: "composio-hint" });
    const result = await this.plugin.waitForConnection(accountId);
    if (result === "ACTIVE") {
      await this.plugin.includeToolkit(toolkit.slug);
      await this.plugin.refreshTools(true);
      new Notice(t("modal.connect.notice", { toolkit: toolkit.name || toolkit.slug }));
      await this.ensureToolkits(true);
      await this.ensureConnectedToolkits(true);
      await this.ensureAccounts(true);
      await this.render();
      return;
    }
    new Notice(
      result === "PENDING"
        ? t("conn.notConfirmed")
        : t("detail.connectionEnded", { status: result }),
    );
    action.empty();
    const retry = action.createEl("button", { text: t("conn.retry") });
    retry.onclick = () => {
      void this.connectToolkit(toolkit, action, repaint);
    };
  } catch (error) {
    const message = errorMessage(error);
    new Notice(t("common.composioNotice", { message }));
    action.empty();
    action.createSpan({ text: message, cls: "composio-block-error" });
  }
}

export function scheduleRemoteSearch(this: ComposioView): void {
  if (this.searchTimer !== null) window.clearTimeout(this.searchTimer);
  const query = this.toolkitSearch.trim();
  const requestId = ++this.searchRequestId;
  if (query.length < 2 || this.toolkitFilter === "connected") {
    this.remoteToolkits = [];
    this.remoteQuery = "";
    this.remoteLoading = false;
    return;
  }
  this.remoteLoading = true;
  this.searchTimer = window.setTimeout(() => {
    void this.plugin
      .searchToolkits(query)
      .then((items) => {
        if (requestId !== this.searchRequestId) return;
        this.remoteToolkits = items;
        this.remoteQuery = query;
      })
      .catch(() => {
        if (requestId !== this.searchRequestId) return;
        this.remoteToolkits = [];
        this.remoteQuery = "";
      })
      .finally(() => {
        if (requestId !== this.searchRequestId) return;
        this.remoteLoading = false;
        this.repaintConnections?.();
      });
  }, 400);
}

export async function ensureConnectedToolkits(this: ComposioView, force = false): Promise<void> {
  if (this.connectedLoading) return;
  if (this.connectedLoaded && !force) return;
  this.connectedLoading = true;
  const scope = this.connectionScope;
  if (force) this.connectedError = "";
  try {
    const toolkits = await this.plugin.listConnectedToolkits();
    if (scope === this.connectionScope) {
      this.connectedToolkits = toolkits;
      this.connectedLoaded = true;
    }
  } catch (error) {
    if (scope === this.connectionScope) this.connectedError = errorMessage(error);
  } finally {
    this.connectedLoading = false;
  }
  if (scope !== this.connectionScope) {
    if (this.toolkitFilter === "connected") await this.ensureConnectedToolkits();
    return;
  }
  if (this.toolkitFilter === "connected") {
    this.repaintConnections?.();
  }
}

export async function ensureToolkits(this: ComposioView, force = false): Promise<void> {
  if (this.toolkitsLoading) return;
  if (this.toolkitsLoaded && !force) return;
  this.toolkitsLoading = true;
  const scope = this.connectionScope;
  if (force) this.toolkitError = "";
  try {
    const toolkits = await this.plugin.loadToolkits(force);
    if (scope === this.connectionScope) {
      this.toolkits = toolkits;
      this.toolkitsLoaded = true;
    }
  } catch (error) {
    if (scope === this.connectionScope) this.toolkitError = errorMessage(error);
  } finally {
    this.toolkitsLoading = false;
  }
  if (scope !== this.connectionScope) await this.ensureToolkits();
}

export async function refreshToolkits(this: ComposioView): Promise<void> {
  this.plugin.invalidateToolkits();
  this.toolkitsLoaded = false;
  this.toolkitError = "";
  this.remoteToolkits = [];
  this.remoteQuery = "";
  this.connectedLoaded = false;
  this.connectedToolkits = [];
  this.connectedError = "";
  this.accountsScope = "";
  await this.ensureToolkits(true);
  await this.ensureAccounts(true);
  if (this.toolkitFilter === "connected") await this.ensureConnectedToolkits(true);
  await this.render();
}
