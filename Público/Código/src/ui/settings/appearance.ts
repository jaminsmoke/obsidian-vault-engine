import { setIcon, type ExtraButtonComponent, type IconName } from "obsidian";
import { t } from "../../core/i18n";
import type { ComposioSettingTab } from "./tab";

/** Ids de grupo en Ajustes (claves de `gruposPlegados`). */
export type SettingsGroupId =
  | "status"
  | "connection"
  | "accounts"
  | "workspaces"
  | "integrations"
  | "view"
  | "advanced";

/** Icono Lucide por `id` de fila (declarativo). */
const ROW_ICONS: Record<string, IconName> = {
  "status-summary": "activity",
  "project-key": "key",
  "user-id": "user",
  store: "shield",
  "accounts-list": "users",
  "disconnect-all": "unplug",
  workspaces: "folder-kanban",
  toolkits: "boxes",
  write: "pencil",
  "safe-mode": "shield-check",
  trusted: "folder-closed",
  "confirm-false": "alert-triangle",
  "image-domains": "image",
  ttl: "timer",
  "block-cache": "eraser",
  "catalog-cache": "hard-drive",
  "base-url": "link",
  session: "unplug",
  tools: "refresh-cw",
};

export function isGroupCollapsed(
  tab: ComposioSettingTab,
  groupId: SettingsGroupId,
): boolean {
  return tab.plugin.settings.gruposPlegados[groupId] === true;
}

export function groupCollapseClass(
  tab: ComposioSettingTab,
  groupId: SettingsGroupId,
): string {
  const parts = ["composio-settings-group", `composio-group-${groupId}`];
  if (isGroupCollapsed(tab, groupId)) parts.push("is-collapsed");
  return parts.join(" ");
}

/** Obsidian no siempre reaplica `cls` en update(); sincronizamos el plegado. */
export function syncGroupCollapsedClasses(tab: ComposioSettingTab): void {
  const ids: SettingsGroupId[] = [
    "status",
    "connection",
    "accounts",
    "workspaces",
    "integrations",
    "view",
    "advanced",
  ];
  for (const groupId of ids) {
    const el = asHtml(tab.containerEl.querySelector(`.composio-group-${groupId}`));
    if (!el) continue;
    el.classList.toggle("is-collapsed", isGroupCollapsed(tab, groupId));
    const button = asHtml(el.querySelector(".extra-setting-button"));
    if (!button) continue;
    const collapsed = isGroupCollapsed(tab, groupId);
    setIcon(button, collapsed ? "chevron-right" : "chevron-down");
    button.setAttribute(
      "aria-label",
      collapsed ? t("settings.expandGroup") : t("settings.collapseGroup"),
    );
  }
}

export function groupCollapseButton(
  tab: ComposioSettingTab,
  groupId: SettingsGroupId,
): (button: ExtraButtonComponent) => void {
  return (button) => {
    const collapsed = isGroupCollapsed(tab, groupId);
    button
      .setIcon(collapsed ? "chevron-right" : "chevron-down")
      .setTooltip(
        collapsed ? t("settings.expandGroup") : t("settings.collapseGroup"),
      )
      .onClick(() => {
        void toggleGroupCollapsed(tab, groupId);
      });
  };
}

async function toggleGroupCollapsed(
  tab: ComposioSettingTab,
  groupId: SettingsGroupId,
): Promise<void> {
  const folded = { ...tab.plugin.settings.gruposPlegados };
  folded[groupId] = !folded[groupId];
  tab.plugin.settings.gruposPlegados = folded;
  await tab.plugin.saveSettings();
  tab.update();
}

/** Tras el render declarativo, añade iconos Lucide a cada fila con `id`. */
export function decorateSettingIcons(tab: ComposioSettingTab): void {
  const items = tab.containerEl.querySelectorAll(".setting-item");
  for (const item of Array.from(items)) {
    if (item.classList.contains("setting-item-heading")) continue;
    const nameEl = asHtml(item.querySelector(".setting-item-name"));
    if (!nameEl) continue;
    if (nameEl.querySelector(".composio-setting-icon")) continue;

    const settingId = resolveSettingId(item, nameEl);
    const iconId = settingId ? ROW_ICONS[settingId] : undefined;
    if (!iconId) continue;

    const icon = nameEl.createSpan({ cls: "composio-setting-icon" });
    icon.setAttribute("aria-hidden", "true");
    nameEl.prepend(icon);
    setIcon(icon, iconId);
  }
}

function asHtml(el: Element | null): HTMLElement | null {
  return el && "classList" in el ? (el as HTMLElement) : null;
}

function resolveSettingId(
  item: Element,
  nameEl: HTMLElement,
): string | undefined {
  const dataId =
    item.getAttribute("data-id") ||
    item.getAttribute("data-setting-id") ||
    nameEl.getAttribute("data-id");
  if (dataId && ROW_ICONS[dataId]) return dataId;

  const text = nameEl.textContent?.trim() ?? "";
  for (const [id, icon] of Object.entries(ROW_ICONS)) {
    void icon;
    const label = labelForSettingId(id);
    if (label && label === text) return id;
  }
  return undefined;
}

const ROW_LABEL_KEYS = {
  "status-summary": "settings.statusSummary",
  "project-key": "settings.projectKeyName",
  "user-id": "settings.userIdName",
  store: "settings.storeName",
  "accounts-list": "settings.accountsName",
  "disconnect-all": "settings.disconnectAllName",
  workspaces: "settings.workspacesName",
  toolkits: "settings.toolkitsName",
  write: "settings.writeName",
  "safe-mode": "settings.safeModeName",
  trusted: "settings.trustedName",
  "confirm-false": "settings.confirmFalseName",
  "image-domains": "settings.imageDomainsName",
  ttl: "settings.ttlName",
  "block-cache": "settings.blockCacheName",
  "catalog-cache": "settings.catalogCacheName",
  "base-url": "settings.baseUrlName",
  session: "settings.sessionName",
  tools: "settings.toolsName",
} as const satisfies Record<keyof typeof ROW_ICONS, Parameters<typeof t>[0]>;

function labelForSettingId(id: string): string | undefined {
  const key = ROW_LABEL_KEYS[id as keyof typeof ROW_LABEL_KEYS];
  return key ? t(key) : undefined;
}
