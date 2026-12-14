import type { ComposioConnectedAccount, ComposioToolkitStatus } from "../../../integrations/others/composio/client";
import type { ToolsPanel } from "./panel";

export function accountsFor(this: ToolsPanel, slug: string): ComposioConnectedAccount[] {
  if (this.accountsScope !== this.plugin.client.accountScope) return [];
  return this.accounts.filter((account) => account.toolkit?.slug === slug);
}

export function accountLabel(this: ToolsPanel, account: ComposioConnectedAccount): string {
  return (
    account.alias ||
    account.state?.val?.displayName ||
    account.data?.displayName ||
    account.data?.email ||
    account.id
  );
}

export function accountSelectionKey(this: ToolsPanel, slug: string): string {
  return JSON.stringify([this.plugin.client.accountScope, slug]);
}

export async function ensureAccounts(this: ToolsPanel, force = false): Promise<void> {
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

export function connectedCount(this: ToolsPanel): number {
  return this.connectedLoaded
    ? this.connectedToolkits.length
    : this.toolkits.filter((toolkit) => this.isConnected(toolkit)).length;
}

export function isConnected(this: ToolsPanel, toolkit: ComposioToolkitStatus): boolean {
  const account = toolkit.connection?.connected_account ?? toolkit.connected_account ?? null;
  if (!account) return false;
  if (account.status) return account.status === "ACTIVE";
  return toolkit.connection?.is_active ?? true;
}
