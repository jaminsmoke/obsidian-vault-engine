import { setIcon, type IconName } from "obsidian";
import { t } from "../../core/i18n";
import type { ComposioSettingTab } from "./tab";

/** Icono Lucide por `id` de fila (declarativo). */
const ROW_ICONS: Record<string, IconName> = {
  "status-summary": "activity",
  "project-key": "key",
  "user-id": "user",
  store: "shield",
  "accounts-list": "users",
  "disconnect-all": "unplug",
  workspaces: "folder-kanban",
  "inspector-open": "panel-right",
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
  "integrations-assisted": "download",
  "integration-editing-toolbar": "pencil-ruler",
  "integration-dataview": "table",
  "integration-templater-obsidian": "file-pen",
  "integration-iconic": "smile",
  "integrations-review": "list-checks",
  "tools-placeholder": "wrench",
};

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
  "inspector-open": "settings.inspectorOnOpenName",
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
  "integrations-assisted": "integrations.assistedName",
  "integration-editing-toolbar": "integrations.editingToolbarName",
  "integration-dataview": "integrations.dataviewName",
  "integration-templater-obsidian": "integrations.templaterName",
  "integration-iconic": "integrations.iconicName",
  "integrations-review": "integrations.review",
  "tools-placeholder": "settings.toolsPlaceholderName",
} as const satisfies Record<keyof typeof ROW_ICONS, Parameters<typeof t>[0]>;

function labelForSettingId(id: string): string | undefined {
  const key = ROW_LABEL_KEYS[id as keyof typeof ROW_LABEL_KEYS];
  return key ? t(key) : undefined;
}
