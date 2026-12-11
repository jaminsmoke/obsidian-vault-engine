import { Notice, Setting } from "obsidian";
import { t } from "../../core/i18n";
import { SCOPED_KEY_DOCS_URL } from "../../core/security/keys/scoped-key";
import { errorMessage } from "../../core/runtime/errors";
import { encryptionBackend, encryptionBackendLabel } from "../../core/security/keys/secure";
import {
  buildSecurityRows,
  overallSecurityLevel,
  securityLevelClass,
} from "../../core/security/policy/security-card";
import { validateBaseUrl } from "../../integrations/others/composio/settings/settings";
import type { VaultEngineSettingTab } from "./tab";
import { storeBadge } from "./helpers";
import { scopeBadges } from "../../integrations/others/composio/scope-probe";
import { keyScopeLabel } from "./connection";

/** Estado de conexión y semáforo de seguridad, compartido por la tarjeta y la cabecera. */
export function securityState(plugin: VaultEngineSettingTab["plugin"]) {
  const settings = plugin.settings;
  const urlCheck = validateBaseUrl(settings.baseUrl);
  const urlInvalid = !urlCheck.ok && !urlCheck.pideConfirmar;
  const hasKey = Boolean(settings.projectApiKey.trim());
  const secrets = Boolean(plugin.secretStore());
  const strength = encryptionBackend();
  const rows = buildSecurityRows({
    hasKey,
    secrets,
    strength,
    allowWriteActions: settings.allowWriteActions,
    toolkits: settings.toolkits,
    urlCheck,
  });
  return {
    urlCheck,
    urlInvalid,
    hasKey,
    configured: hasKey && !urlInvalid,
    secrets,
    strength,
    rows,
    overall: overallSecurityLevel(rows),
  };
}

export function renderStatusCard(this: VaultEngineSettingTab, setting: Setting): void {
  const settings = this.plugin.settings;
  const { urlCheck, urlInvalid, configured, secrets, strength, rows, overall } =
    securityState(this.plugin);
  const badge = storeBadge(secrets, strength);

  setting.settingEl.empty();
  setting.settingEl.addClass("ve-status-card-row");

  const card = setting.settingEl.createDiv({ cls: "ve-status-card" });
  const head = card.createDiv({ cls: "ve-status-head" });
  head.createSpan({ cls: `ve-dot ${securityLevelClass(overall)}` });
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
      cls: "ve-badge is-yellow",
      text: strength === "débil" ? "basic_text" : t("settings.unknownBackend"),
    });
  }
  if (configured && settings.sessionId) {
    head.createSpan({ cls: "ve-badge is-blue", text: t("settings.sessionActive") });
  }
  const probe = this.plugin.client.scopeProbe;
  if (configured) {
    for (const badge of scopeBadges(settings.projectApiKeyScope, probe)) {
      if (badge.kind === "undetermined") {
        head.createSpan({
          cls: "ve-badge is-blue",
          text: t("settings.keyScopeUndeterminedBadge"),
        });
        continue;
      }
      head.createSpan({
        cls:
          badge.scope === "readonly"
            ? "ve-badge is-yellow"
            : badge.scope === "session"
              ? "ve-badge is-blue"
              : "ve-badge is-green",
        text: keyScopeLabel(badge.scope),
      });
    }
  }

  const summary: string[] = [];
  if (configured) {
    const project = settings.projectName || settings.projectId;
    if (project) summary.push(project);
    summary.push(settings.userId);
    summary.push(
      this.plugin.toolsLoaded
        ? t("view.toolsCount", { count: this.plugin.tools.length })
        : t("view.toolsNotLoaded"),
    );
    if (!settings.sessionId) summary.push(t("settings.noSession"));
  }
  card.createDiv({
    cls: "ve-hint",
    text: urlInvalid
      ? t("settings.statusHintUrl", { reason: urlCheck.motivo })
      : configured
        ? t("settings.statusHintOk", { summary: summary.join(" · ") })
        : t("settings.statusHintMissing"),
  });
  if (configured && probe && !probe.determined) {
    card.createDiv({
      cls: "ve-status-feedback is-warn",
      text: t("settings.keyScopeUndetermined", { reason: probe.reason ?? "" }),
    });
  }

  const security = card.createDiv({ cls: "ve-security-section" });
  security.createEl("strong", {
    cls: "ve-security-title",
    text: t("security.sectionTitle"),
  });
  const list = security.createDiv({ cls: "ve-security-rows" });
  for (const row of rows) {
    const line = list.createDiv({ cls: "ve-security-row" });
    line.createSpan({ cls: `ve-dot ${securityLevelClass(row.level)}` });
    const body = line.createDiv({ cls: "ve-security-body" });
    body.createSpan({ cls: "ve-security-label", text: row.label });
    body.createSpan({ cls: "ve-security-detail", text: row.detail });
    if (row.actionLabel && row.actionId) {
      const action = line.createEl("button", {
        text: row.actionLabel,
        cls: "ve-security-action",
      });
      const actionId = row.actionId;
      action.onclick = () => {
        switch (actionId) {
          case "open-docs":
            window.open(SCOPED_KEY_DOCS_URL, "_blank");
            return;
          case "open-onboarding":
            this.plugin.openOnboarding();
            return;
          case "open-catalog":
            this.plugin.openSettingsSection("catalog");
            return;
          case "open-connection":
            this.plugin.openSettingsSection("connection");
            return;
          default: {
            const _exhaustive: never = actionId;
            return _exhaustive;
          }
        }
      };
    }
  }

  // P236: acciones principales y utilidades en dos filas fijas (antes un único
  // wrap dejaba «Copiar diagnóstico» suelto en otra línea).
  const actions = card.createDiv({ cls: "ve-actions" });
  const test = actions.createEl("button", { text: t("settings.testConnection") });
  test.disabled = !configured;
  const openView = actions.createEl("button", { text: t("settings.openView"), cls: "mod-cta" });
  openView.onclick = () => this.plugin.openToolsSettings();
  const tools = card.createDiv({ cls: "ve-actions ve-actions-secondary" });
  const onboard = tools.createEl("button", { text: t("settings.openOnboarding") });
  onboard.onclick = () => this.plugin.openOnboarding();
  const execLog = tools.createEl("button", { text: t("settings.openExecutionLog") });
  execLog.onclick = () => this.plugin.openExecutionLog();
  const copy = tools.createEl("button", { text: t("settings.copyDiagnostics") });
  copy.onclick = () => void this.copyDiagnostic();

  const feedback = card.createDiv({ cls: "ve-status-feedback" });
  test.onclick = () => void this.testConnection(test, feedback);
}

export async function testConnection(
  this: VaultEngineSettingTab,
  button: HTMLButtonElement,
  feedback: HTMLElement,
): Promise<void> {
  button.disabled = true;
  feedback.removeClass("is-ok", "is-error");
  feedback.setText(t("settings.testing"));
  try {
    const probe = await this.plugin.client.probeKeyCapabilities();
    if (!probe.determined) {
      feedback.addClass("is-warn");
      feedback.setText(t("settings.keyScopeUndetermined", { reason: probe.reason ?? "" }));
      this.update();
      return;
    }
    feedback.addClass("is-ok");
    feedback.setText(
      t("settings.testOkScope", {
        count: probe.toolCount,
        scope: keyScopeLabel(probe.scope),
      }),
    );
    this.update();
  } catch (error) {
    feedback.addClass("is-error");
    feedback.setText(errorMessage(error));
  } finally {
    button.disabled = false;
  }
}

export async function copyDiagnostic(this: VaultEngineSettingTab): Promise<void> {
  const settings = this.plugin.settings;
  const strength = encryptionBackend();
  const secrets = Boolean(this.plugin.secretStore());
  const yes = t("block.yes");
  const no = t("block.no");
  const lines = [
    t("diag.header", { version: this.plugin.manifest.version }),
    t("diag.baseUrl", { url: settings.baseUrl }),
    t("diag.projectKey", { value: settings.projectApiKey ? yes : no }),
    t("diag.keyScope", {
      value: this.plugin.client.scopeProbe?.determined === false
        ? `${t("settings.keyScopeUndeterminedBadge")} (${keyScopeLabel(settings.projectApiKeyScope)})`
        : keyScopeLabel(settings.projectApiKeyScope),
    }),
    t("diag.store", {
      value: secrets
        ? `${t("settings.secretStorage")} · ${encryptionBackendLabel(strength)}`
        : encryptionBackendLabel(strength),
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
