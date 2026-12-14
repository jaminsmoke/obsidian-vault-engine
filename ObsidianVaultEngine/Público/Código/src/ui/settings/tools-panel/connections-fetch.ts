import { errorMessage } from "../../../core/runtime/errors";
import type { ToolsPanel } from "./panel";

export function scheduleRemoteSearch(this: ToolsPanel): void {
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

export async function ensureConnectedToolkits(this: ToolsPanel, force = false): Promise<void> {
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

export async function ensureToolkits(this: ToolsPanel, force = false): Promise<void> {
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

export async function refreshToolkits(this: ToolsPanel): Promise<void> {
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
