import { setIcon, type IconName } from "obsidian";
import { t } from "../../core/i18n";
import type { VaultEngineSettingTab } from "./tab";

/** Icono Lucide por `id` de fila (declarativo). */
const ROW_ICONS: Record<string, IconName> = {
  general: "sliders-horizontal",
  integrations: "plug",
  security: "shield",
  vaults: "vault",
  composio: "blocks",
  plugins: "puzzle",
  "composio-status": "gauge",
  "composio-connection": "key-round",
  "composio-catalog": "library",
  "composio-tools": "wrench",
  "status-summary": "activity",
  "project-key": "key",
  "user-id": "user",
  store: "shield",
  "accounts-list": "users",
  "disconnect-all": "unplug",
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
};

type SettingModal = { activeTab?: unknown; modalEl?: HTMLElement };

function settingModal(tab: VaultEngineSettingTab): SettingModal | undefined {
  return (tab.app as unknown as { setting?: SettingModal }).setting;
}

/**
 * Aplica los iconos cuando aparece el DOM (P234). El render declarativo llega
 * después de getSettingDefinitions() y las subpáginas se pintan en un
 * `.setting-page` que sustituye a `containerEl`, así que se observa el modal
 * de Ajustes y solo se decora con nuestra pestaña activa (el modal es
 * compartido con las pestañas de Obsidian y de otros plugins).
 * Devuelve la función que desconecta el observador.
 */
export function watchSettingIcons(tab: VaultEngineSettingTab): () => void {
  let queued = false;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      const modal = settingModal(tab);
      if (modal?.activeTab !== tab) return;
      const root = modal.modalEl?.querySelector<HTMLElement>(".vertical-tab-content-container");
      decorateSettingIcons(root ?? tab.containerEl);
    });
  });
  observer.observe(tab.containerEl, { childList: true, subtree: true });
  const modalEl = settingModal(tab)?.modalEl;
  if (modalEl) observer.observe(modalEl, { childList: true, subtree: true });
  return () => observer.disconnect();
}

/** Añade iconos Lucide a cada fila con `id` conocido dentro de `root`. */
function decorateSettingIcons(root: HTMLElement): void {
  const items = root.querySelectorAll(".setting-item");
  for (const item of Array.from(items)) {
    if (item.classList.contains("setting-item-heading")) continue;
    const nameEl = asHtml(item.querySelector(".setting-item-name"));
    if (!nameEl) continue;
    if (nameEl.querySelector(".ve-setting-icon")) continue;

    const settingId = resolveSettingId(item, nameEl);
    const iconId = settingId ? ROW_ICONS[settingId] : undefined;
    if (!iconId) continue;

    const icon = nameEl.createSpan({ cls: "ve-setting-icon" });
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
  general: "settings.section.general",
  integrations: "settings.section.integrations",
  security: "settings.section.security",
  vaults: "settings.vaults.title",
  composio: "settings.integrations.composio",
  plugins: "settings.integrations.plugins",
  "composio-status": "settings.section.status",
  "composio-connection": "settings.section.connection",
  "composio-catalog": "settings.section.catalog",
  "composio-tools": "settings.section.tools",
  "status-summary": "settings.statusSummary",
  "project-key": "settings.projectKeyName",
  "user-id": "settings.userIdName",
  store: "settings.storeName",
  "accounts-list": "settings.accountsName",
  "disconnect-all": "settings.disconnectAllName",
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
} as const satisfies Record<keyof typeof ROW_ICONS, Parameters<typeof t>[0]>;

function labelForSettingId(id: string): string | undefined {
  const key = ROW_LABEL_KEYS[id as keyof typeof ROW_LABEL_KEYS];
  return key ? t(key) : undefined;
}
