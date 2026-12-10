import { Notice, setIcon } from "obsidian";
import type { ComposioTool, ComposioToolkitStatus } from "../../../integrations/others/composio/client";
import { t } from "../../../core/i18n";
import { errorMessage } from "../../../core/runtime/errors";
import { noticeMessage } from "../../../core/runtime/notice";
import type { ToolsPanel } from "./panel";
import { renderToolkitToolList } from "./toolkit-tools";

export function renderToolkit(
  this: ToolsPanel,
  parent: HTMLElement,
  toolkit: ComposioToolkitStatus,
  repaint: () => void,
  toolkitTools: ComposioTool[],
): void {
  const item = parent.createDiv({ cls: "ve-toolkit-item" });
  const row = item.createDiv({ cls: "ve-toolkit" });
  const toolkitName = toolkit.name || toolkit.slug;
  const bodyId = `ve-toolkit-tools-${crypto.randomUUID()}`;
  const toggle = row.createEl("button", {
    cls: "ve-toolkit-toggle",
    attr: { type: "button", "aria-controls": bodyId, "aria-label": t("conn.toolsForApp", { app: toolkitName }) },
  });
  const caret = toggle.createSpan({ cls: "ve-toolkit-caret", attr: { "aria-hidden": "true" } });
  const logo = toolkit.meta?.logo;
  const initial = toolkitName.slice(0, 1).toUpperCase();
  const placeholder = (): HTMLSpanElement => {
    const box = toggle.ownerDocument.createElement("span");
    box.className = "ve-toolkit-logo is-placeholder";
    box.setText(initial);
    box.setAttribute("aria-hidden", "true");
    return box;
  };
  if (logo) {
    const img = toggle.createEl("img", { cls: "ve-toolkit-logo" });
    img.src = logo;
    img.alt = "";
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.onerror = () => img.replaceWith(placeholder());
  } else {
    toggle.appendChild(placeholder());
  }

  const info = toggle.createSpan({ cls: "ve-toolkit-info" });
  info.createSpan({ text: toolkitName, cls: "ve-toolkit-name" });
  const meta = [toolkit.slug];
  if (toolkit.is_no_auth) meta.push(t("conn.noAuthMeta"));
  if (toolkitTools.length > 0) {
    meta.push(t("conn.toolsCount", { count: toolkitTools.length }));
  }
  info.createSpan({ text: meta.join(" · "), cls: "ve-tool-meta" });
  const accounts = this.accountsFor(toolkit.slug);
  if (accounts.length > 0) {
    info.createSpan({
      text: accounts.map((account) => this.accountLabel(account)).join(" · "),
      cls: "ve-toolkit-accounts",
    });
  }

  const action = row.createDiv({ cls: "ve-toolkit-action" });
  if (toolkit.is_no_auth) {
    action.createSpan({ text: t("conn.noAuthBadge"), cls: "ve-badge is-gray" });
  } else if (this.isConnected(toolkit) || accounts.length > 0) {
    action.createSpan({
      text:
        accounts.length > 1
          ? t("conn.accountsCount", { count: accounts.length })
          : t("view.connectedBadge"),
      cls: "ve-badge is-green",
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

  const body = item.createDiv({ cls: "ve-toolkit-tools", attr: { id: bodyId } });
  const paintOpen = () => {
    const open = this.expandedToolkits.has(toolkit.slug);
    toggle.setAttribute("aria-expanded", String(open));
    item.toggleClass("is-open", open);
    setIcon(caret, open ? "chevron-down" : "chevron-right");
    body.hidden = !open;
    body.empty();
    if (open) renderToolkitToolList(body, toolkitName, toolkitTools, this.catalog, this.plugin.toolsLoaded, async () => {
      await this.plugin.refreshTools(true);
      this.repaintConnections?.();
    });
  };
  toggle.onclick = () => {
    if (!this.expandedToolkits.delete(toolkit.slug)) this.expandedToolkits.add(toolkit.slug);
    paintOpen();
  };
  paintOpen();
}

export async function connectToolkit(
  this: ToolsPanel,
  toolkit: ComposioToolkitStatus,
  action: HTMLElement,
  repaint: () => void,
): Promise<void> {
  action.empty();
  action.createSpan({ text: t("conn.opening"), cls: "ve-hint" });
  try {
    const accountId = await this.plugin.startToolkitConnection(toolkit.slug);
    action.empty();
    action.createSpan({ text: t("detail.waitingAuth"), cls: "ve-hint" });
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
    noticeMessage(message);
    action.empty();
    action.createSpan({ text: message, cls: "ve-block-error" });
  }
}
