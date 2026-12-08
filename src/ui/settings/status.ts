import { Notice, Setting } from "obsidian";
import { t } from "../../i18n";
import { errorMessage } from "../../lib/errors";
import {
  encryptionBackend,
  encryptionBackendLabel,
} from "../../lib/secure";
import { validateBaseUrl } from "../../lib/settings-mapping";
import type { ComposioSettingTab } from "../settings";
import { storeBadge } from "./helpers";

export function renderStatusCard(this: ComposioSettingTab, setting: Setting): void {
  const settings = this.plugin.settings;
  const urlCheck = validateBaseUrl(settings.baseUrl);
  const urlInvalid = !urlCheck.ok && !urlCheck.pideConfirmar;
  const configured = Boolean(settings.projectApiKey.trim()) && !urlInvalid;
  const secrets = Boolean(this.plugin.secretStore());
  const strength = encryptionBackend();
  const badge = storeBadge(secrets, strength);

  setting.settingEl.empty();
  setting.settingEl.addClass("composio-status-card-row");

  const card = setting.settingEl.createDiv({ cls: "composio-status-card" });
  const head = card.createDiv({ cls: "composio-status-head" });
  head.createSpan({ cls: `composio-dot ${configured ? "is-ok" : "is-warn"}` });
  head.createEl("strong", {
    text: urlInvalid
      ? t("settings.urlInvalid")
      : configured
        ? t("settings.configured")
        : t("settings.missingKey"),
  });
  head.createSpan({ cls: badge.cls, text: badge.text });
  if (!secrets && (strength === "débil" || strength === "desconocido")) {
    head.createSpan({
      cls: "composio-badge is-yellow",
      text: strength === "débil" ? "basic_text" : t("settings.unknownBackend"),
    });
  }
  if (configured && settings.sessionId) {
    head.createSpan({ cls: "composio-badge is-blue", text: t("settings.sessionActive") });
  }
  // Composio no expone si la clave es total o acotada; solo se sabrá por un 403.
  if (configured) {
    head.createSpan({ cls: "composio-badge", text: t("settings.scopeUnknown") });
  }

  const summary: string[] = [];
  if (configured) {
    const project = settings.projectName || settings.projectId;
    if (project) summary.push(project);
    summary.push(settings.userId);
    summary.push(
      this.plugin.toolsLoaded
        ? t("panel.toolsCount", { count: this.plugin.tools.length })
        : t("panel.toolsNotLoaded"),
    );
    if (!settings.sessionId) summary.push(t("settings.noSession"));
  }
  card.createDiv({
    cls: "composio-hint",
    text: urlInvalid
      ? t("settings.statusHintUrl", { reason: urlCheck.motivo })
      : configured
        ? t("settings.statusHintOk", { summary: summary.join(" · ") })
        : t("settings.statusHintMissing"),
  });

  const actions = card.createDiv({ cls: "composio-actions" });
  const test = actions.createEl("button", { text: t("settings.testConnection") });
  test.disabled = !configured;
  const panel = actions.createEl("button", { text: t("settings.openPanel"), cls: "mod-cta" });
  panel.onclick = () => void this.plugin.activateView();
  const copy = actions.createEl("button", { text: t("settings.copyDiagnostics") });
  copy.onclick = () => void this.copyDiagnostic();

  const feedback = card.createDiv({ cls: "composio-status-feedback" });
  test.onclick = () => void this.testConnection(test, feedback);
}

export async function testConnection(
  this: ComposioSettingTab,
  button: HTMLButtonElement,
  feedback: HTMLElement,
): Promise<void> {
  button.disabled = true;
  feedback.removeClass("is-ok", "is-error");
  feedback.setText(t("settings.testing"));
  try {
    const count = await this.plugin.client.validateProjectKey();
    feedback.addClass("is-ok");
    feedback.setText(t("settings.testOk", { count }));
  } catch (error) {
    feedback.addClass("is-error");
    feedback.setText(errorMessage(error));
  } finally {
    button.disabled = false;
  }
}

export async function copyDiagnostic(this: ComposioSettingTab): Promise<void> {
  const settings = this.plugin.settings;
  const strength = encryptionBackend();
  const secrets = Boolean(this.plugin.secretStore());
  const yes = t("block.yes");
  const no = t("block.no");
  const lines = [
    t("diag.header", { version: this.plugin.manifest.version }),
    t("diag.baseUrl", { url: settings.baseUrl }),
    t("diag.projectKey", { value: settings.projectApiKey ? yes : no }),
    t("diag.store", {
      value: secrets ? t("settings.secretStorage") : encryptionBackendLabel(strength),
    }),
    t("diag.legacy", { value: strength }),
    t("diag.userId", { value: settings.userId }),
    t("diag.toolkits", { value: settings.toolkits || t("diag.all") }),
    t("diag.tools", { count: this.plugin.tools.length }),
    t("diag.session", { value: settings.sessionId ? yes : no }),
  ];
  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    new Notice(t("settings.diagCopied"));
  } catch {
    new Notice(t("settings.diagCopyFail"));
  }
}
