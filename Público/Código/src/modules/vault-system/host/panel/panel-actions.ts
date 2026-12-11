/** Acciones con efectos del panel de control (P232): abrir, copiar, redescubrir y guardar. */
import { Notice, TFile, type App } from "obsidian";
import { t } from "../../../../core/i18n";
import { syncProjectVaultIcons } from "../../../../integrations/obsidian/iconic";
import type VaultEnginePlugin from "../../../../main";
import type { DashboardTarget } from "../../model/dashboard";
import type { ProjectVaultSnapshot } from "../../model/types";
import { clearUserRuleEvaluationCache } from "../../evaluation/cached";
import { discoverProjectVaultFromAppAsync } from "../obsidian";
import { refreshProjectVaultExplorer } from "../explorer/explorer-refresh";
import { applyProjectVaultHygiene } from "../hygiene";
import { noticeError } from "../notices";
import { persistControlDraft } from "./panel-persist";
import { canEditTitle, type ControlDraftValues } from "./panel-draft";

export async function openProtocolFile(app: App, path: string): Promise<void> {
  const file = app.vault.getAbstractFileByPath(path);
  if (!(file instanceof TFile)) {
    new Notice(t("vs.panel.protocolMissing"));
    return;
  }
  await app.workspace.getLeaf(false).openFile(file);
}

export async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    new Notice(t("vs.panel.copied"));
  } catch (error) {
    noticeError(error);
  }
}

/** Redescubre el Project Vault y refresca explorador; `null` si ya no existe. */
export async function rediscoverProjectVault(
  plugin: VaultEnginePlugin,
): Promise<ProjectVaultSnapshot | null> {
  const next = await discoverProjectVaultFromAppAsync(plugin.app);
  if (!next) {
    new Notice(t("vs.panel.noSnapshot"));
    return null;
  }
  plugin.projectVault = next;
  clearUserRuleEvaluationCache();
  refreshProjectVaultExplorer();
  return next;
}

/**
 * Escribe el borrador en su protocolo y resincroniza snapshot, explorador,
 * higiene e iconos. Devuelve el snapshot refrescado, o `false` si no se escribió.
 */
export async function saveControlPanelDraft(
  plugin: VaultEnginePlugin,
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  draft: ControlDraftValues,
): Promise<ProjectVaultSnapshot | null | false> {
  const wrote = await persistControlDraft({
    write: (path, data) => plugin.app.vault.adapter.write(path, data),
    snapshot,
    target,
    title: draft.title,
    publicAccess: draft.publicAccess,
    customRules: draft.customRules,
  });
  if (!wrote) {
    if (canEditTitle(target) && !draft.title.trim()) new Notice(t("vs.panel.titleRequired"));
    return false;
  }
  const refreshed = await discoverProjectVaultFromAppAsync(plugin.app);
  if (refreshed) {
    plugin.projectVault = refreshed;
    clearUserRuleEvaluationCache();
  }
  refreshProjectVaultExplorer();
  if (plugin.projectVault) {
    applyProjectVaultHygiene(plugin.app, { syncFilters: false });
    syncProjectVaultIcons(plugin.app, plugin.settings);
  }
  new Notice(t("vs.panel.saved"));
  return refreshed;
}
