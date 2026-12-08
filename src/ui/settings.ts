import {
  App,
  Notice,
  PluginSettingTab,
  SecretComponent,
  Setting,
  TextComponent,
  type SettingDefinitionItem,
} from "obsidian";
import { asText } from "../blocks/helpers";
import { errorMessage, explainComposioError, httpStatus } from "../lib/errors";
import { t } from "../i18n";
import { checkKeyShape } from "../lib/key-shape";
import { openInBrowser } from "../lib/open-external";
import {
  SCOPED_KEY_DASHBOARD_URL,
  SCOPED_KEY_DOCS_URL,
  scopedKeySettingsHint,
} from "../lib/scoped-key";
import {
  encryptionBackend,
  encryptionBackendLabel,
  type EncryptionStrength,
} from "../lib/secure";
import {
  applyBaseUrl,
  applyControlValue,
  readControlValue,
  validateBaseUrl,
} from "../lib/settings-mapping";
import { applyWorkspacesEnabled } from "../workflows/workspace/commands";
import { refreshWorkspaceExplorer } from "../workflows/workspace/explorer";
import { ConfirmHostModal } from "./modals";
import type ComposioToolsPlugin from "../main";

function storeBadge(
  secrets: boolean,
  strength: EncryptionStrength,
): { cls: string; text: string } {
  if (secrets) return { cls: "composio-badge is-green", text: t("settings.secretStorage") };
  switch (strength) {
    case "fuerte":
      return { cls: "composio-badge is-green", text: encryptionBackendLabel(strength) };
    case "débil":
      return { cls: "composio-badge is-yellow", text: encryptionBackendLabel(strength) };
    case "desconocido":
      return { cls: "composio-badge is-yellow", text: encryptionBackendLabel(strength) };
    case "ninguno":
      return { cls: "composio-badge is-red", text: t("settings.noStore") };
    default: {
      const _exhaustive: never = strength;
      return _exhaustive;
    }
  }
}

function storeHintText(secrets: boolean, strength: EncryptionStrength): string {
  if (secrets) {
    const legacy =
      strength === "débil"
        ? t("settings.storeLegacyWeak")
        : strength === "desconocido"
          ? t("settings.storeLegacyUnknown")
          : "";
    return t("settings.storeInSecrets", { legacy });
  }
  switch (strength) {
    case "fuerte":
      return t("settings.storeNoSecretsStrong");
    case "débil":
      return t("settings.storeNoSecretsWeak");
    case "desconocido":
      return t("settings.storeNoSecretsUnknown");
    case "ninguno":
      return t("settings.storeNoSecretsNone");
    default: {
      const _exhaustive: never = strength;
      return _exhaustive;
    }
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

type KeyFeedback = { text: string; ok: boolean };

/** Descripción de la fila con el resultado de la última prueba, si lo hay. */
function keyDesc(desc: string, feedback: KeyFeedback | null): string | DocumentFragment {
  if (!feedback) return desc;
  const fragment = createFragment();
  fragment.createSpan({ text: desc });
  fragment.createDiv({
    cls: `composio-status-feedback ${feedback.ok ? "is-ok" : "is-error"}`,
    text: feedback.text,
  });
  return fragment;
}

export class ComposioSettingTab extends PluginSettingTab {
  plugin: ComposioToolsPlugin;
  private keyFeedback: { kind: "project"; text: string; ok: boolean } | null = null;

  constructor(app: App, plugin: ComposioToolsPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  getControlValue(key: string): unknown {
    return readControlValue(this.plugin.settings, key);
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    if (key === "workspacesEnabled") {
      const result = await applyWorkspacesEnabled(this.plugin, Boolean(value));
      if (!result.ok) {
        new Notice(t("common.composioNotice", { message: result.error ?? "" }));
        this.update();
        return;
      }
      refreshWorkspaceExplorer();
      this.update();
      return;
    }

    const scope = this.plugin.client.accountScope;
    const update = applyControlValue(this.plugin.settings, key, value);

    if (update.error) {
      new Notice(t("common.composioNotice", { message: update.error }));
      this.update();
      return;
    }
    if (update.confirmHost && update.pendingBaseUrl) {
      this.confirmBaseUrl(update.pendingBaseUrl, update.confirmHost);
      return;
    }

    if (update.secret === "project") {
      if (await this.plugin.setProjectApiKey(asText(value))) {
        new Notice(t("settings.keySaved"));
        this.update();
      }
      return;
    }
    if (scope !== this.plugin.client.accountScope) {
      this.plugin.clearBlockCache();
      this.plugin.invalidateToolkits();
    }
    if (update.persist) await this.plugin.saveSettings();
  }

  private confirmBaseUrl(baseUrl: string, host: string): void {
    new ConfirmHostModal(
      this.app,
      host,
      baseUrl,
      () => {
        void (async () => {
          applyBaseUrl(this.plugin.settings, baseUrl);
          this.plugin.clearBlockCache();
          this.plugin.invalidateToolkits();
          await this.plugin.saveSettings();
          new Notice(t("settings.baseUrlSet", { url: baseUrl }));
          this.update();
        })();
      },
      () => this.update(),
    ).open();
  }

  getSettingDefinitions(): SettingDefinitionItem[] {
    const settings = this.plugin.settings;
    const hasProjectKey = Boolean(settings.projectApiKey.trim());
    const secrets = Boolean(this.plugin.secretStore());
    const strength = encryptionBackend();
    const sessionText = settings.sessionId
      ? t("settings.sessionSaved")
      : t("settings.sessionNone");
    const toolsText = this.plugin.toolsLoaded
      ? t("settings.toolsLoaded", { count: this.plugin.tools.length })
      : t("settings.toolsNotLoaded");
    const projectFeedback = this.keyFeedback?.kind === "project" ? this.keyFeedback : null;
    const storeHint = storeHintText(secrets, strength);
    const urlCheck = validateBaseUrl(settings.baseUrl);
    const baseUrlDesc = urlCheck.ok
      ? t("settings.baseUrlDesc")
      : urlCheck.pideConfirmar
        ? t("settings.baseUrlForeign", { host: urlCheck.host })
        : t("settings.baseUrlInvalid", { reason: urlCheck.motivo });

    return [
      {
        type: "group",
        heading: t("settings.groupStatus"),
        items: [
          {
            name: t("settings.statusSummary"),
            aliases: t("settings.statusAliases").split(",").map((alias) => alias.trim()),
            render: (setting) => this.renderStatusCard(setting),
          },
        ],
      },
      {
        type: "group",
        heading: t("settings.groupConnection"),
        items: [
          {
            name: "Project API key",
            desc: keyDesc(
              hasProjectKey
                ? t("settings.keyDescSaved", { hint: scopedKeySettingsHint() })
                : t("settings.keyDescRequired", { hint: scopedKeySettingsHint() }),
              projectFeedback,
            ),
            render: (setting) => this.renderKeyRow(setting, hasProjectKey),
          },
          {
            name: t("settings.userIdName"),
            desc: t("settings.userIdDesc", { userId: settings.userId }),
            render: (setting) => this.renderUserRow(setting),
          },
          {
            name: t("settings.storeName"),
            desc: storeHint,
          },
        ],
      },
      {
        type: "group",
        heading: t("settings.groupWorkspaces"),
        items: [
          {
            name: t("settings.workspacesName"),
            desc: hasProjectKey
              ? t("settings.workspacesDesc")
              : t("settings.workspacesNeedsKey"),
            control: { type: "toggle", key: "workspacesEnabled" },
          },
        ],
      },
      {
        type: "group",
        heading: t("settings.groupPanel"),
        items: [
          {
            name: t("settings.toolkitsName"),
            desc: t("settings.toolkitsDesc"),
            control: { type: "text", key: "toolkits", placeholder: "gmail, github, slack" },
          },
          {
            name: t("settings.writeName"),
            desc: t("settings.writeDesc"),
            control: { type: "toggle", key: "allowWriteActions" },
          },
          {
            name: t("settings.safeModeName"),
            desc: t("settings.safeModeDesc"),
            control: { type: "toggle", key: "modoSeguro" },
          },
          {
            name: t("settings.trustedName"),
            desc: t("settings.trustedDesc"),
            control: {
              type: "text",
              key: "carpetasConfiables",
              placeholder: t("settings.trustedPlaceholder"),
            },
          },
          {
            name: t("settings.confirmFalseName"),
            desc: t("settings.confirmFalseDesc"),
            control: { type: "toggle", key: "permitirConfirmFalse" },
          },
          {
            name: t("settings.imageDomainsName"),
            desc: t("settings.imageDomainsDesc"),
            control: {
              type: "text",
              key: "dominiosImagenPermitidos",
              placeholder: "github.com, avatars.githubusercontent.com",
            },
          },
          {
            name: t("settings.ttlName"),
            desc: t("settings.ttlDesc"),
            control: { type: "number", key: "blockCacheTtl", min: 0, step: 1 },
          },
          {
            name: t("settings.blockCacheName"),
            desc: t("settings.blockCacheDesc"),
            render: (setting) => {
              setting.addButton((button) =>
                button.setButtonText(t("settings.clearCache")).onClick(() => {
                  this.plugin.clearBlockCache();
                  new Notice(t("settings.blockCacheCleared"));
                }),
              );
            },
          },
          {
            name: t("settings.catalogCacheName"),
            desc: t("settings.catalogCacheDesc"),
            render: (setting) => {
              const refreshDesc = async (): Promise<void> => {
                const info = await this.plugin.getCacheInfo();
                const total = info.toolkitsBytes + info.toolsBytes;
                const text = total
                  ? t("settings.diskCopy", {
                      total: formatBytes(total),
                      apps: formatBytes(info.toolkitsBytes),
                      tools: formatBytes(info.toolsBytes),
                    })
                  : t("settings.noDiskCopy");
                if (setting.descEl.isConnected) setting.descEl.setText(text);
              };
              void refreshDesc();
              setting.addButton((button) =>
                button.setButtonText(t("settings.emptyCache")).onClick(async () => {
                  button.setDisabled(true);
                  await this.plugin.clearCaches();
                  new Notice(t("settings.catalogCacheCleared"));
                  await refreshDesc();
                  button.setDisabled(false);
                }),
              );
            },
          },
        ],
      },
      {
        type: "group",
        heading: t("settings.groupAdvanced"),
        items: [
          {
            name: t("settings.baseUrlName"),
            desc: baseUrlDesc,
            control: {
              type: "text",
              key: "baseUrl",
              placeholder: "https://backend.composio.dev/api/v3.1",
              validate: (value) => {
                const check = validateBaseUrl(asText(value));
                return check.ok || check.pideConfirmar ? undefined : check.motivo;
              },
            },
          },
          {
            name: t("settings.sessionName"),
            desc: sessionText,
            render: (setting) => {
              setting.addButton((button) =>
                button.setButtonText(t("settings.deleteSession")).onClick(async () => {
                  this.plugin.settings.sessionId = "";
                  await this.plugin.saveSettings();
                  new Notice(t("settings.sessionCleared"));
                  this.update();
                }),
              );
            },
          },
          {
            name: t("settings.toolsName"),
            desc: toolsText,
            render: (setting) => {
              setting.addButton((button) =>
                button
                  .setButtonText(t("common.refresh"))
                  .setDisabled(!hasProjectKey)
                  .onClick(async () => {
                    button.setDisabled(true);
                    try {
                      await this.plugin.refreshTools(true);
                      this.update();
                    } catch (error) {
                      new Notice(t("common.composioNotice", { message: errorMessage(error) }));
                      button.setDisabled(false);
                    }
                  }),
              );
            },
          },
        ],
      },
    ];
  }

  private renderStatusCard(setting: Setting): void {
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

  private renderKeyRow(setting: Setting, saved: boolean): void {
    const store = this.plugin.secretStore();
    const secretId = this.plugin.settings.projectApiKeySecretId;

    const finishProjectValidation = async (
      previous: string,
      previousId: string,
      shapeAviso?: string,
    ): Promise<void> => {
      try {
        await this.plugin.client.validateProjectKey();
        this.keyFeedback = {
          kind: "project",
          ok: true,
          text: shapeAviso ?? t("settings.keyValidFeedback"),
        };
        new Notice(t("settings.keyValid"));
      } catch (error) {
        const message = explainComposioError(error);
        const discard = httpStatus(error) === 401 || httpStatus(error) === 403;
        if (discard) {
          this.plugin.settings.projectApiKey = previous;
          this.plugin.settings.projectApiKeySecretId = previousId;
          await this.plugin.saveSettings();
          this.keyFeedback = {
            kind: "project",
            ok: false,
            text: t("settings.keepPrevious", { message }),
          };
        } else {
          this.keyFeedback = {
            kind: "project",
            ok: false,
            text: t("settings.keySavedAnyway", { message }),
          };
        }
        new Notice(t("common.composioNotice", { message }));
      }
      this.update();
    };

    const bindLinkedSecret = async (id: string, value: string): Promise<void> => {
      const shape = checkKeyShape(value, "project");
      if (!shape.ok) {
        new Notice(t("common.composioNotice", { message: shape.motivo ?? t("settings.keyInvalid") }));
        return;
      }
      const previous = this.plugin.settings.projectApiKey;
      const previousId = this.plugin.settings.projectApiKeySecretId;
      this.plugin.settings.projectApiKey = value;
      this.plugin.settings.projectApiKeySecretId = id;
      this.plugin.settings.projectApiKeyEncrypted = "";
      if (previous !== value || previousId !== id) this.plugin.settings.keyRevision += 1;
      this.plugin.settings.sessionId = "";
      this.plugin.clearBlockCache();
      this.plugin.invalidateToolkits();
      this.plugin.invalidateTools();
      await this.plugin.saveSettings();
      await finishProjectValidation(previous, previousId, shape.aviso);
    };

    const applyPlaintext = async (value: string): Promise<void> => {
      const shape = checkKeyShape(value, "project");
      if (!shape.ok) {
        new Notice(t("common.composioNotice", { message: shape.motivo ?? t("settings.keyInvalid") }));
        return;
      }
      const previous = this.plugin.settings.projectApiKey;
      const previousId = this.plugin.settings.projectApiKeySecretId;
      const ok = await this.plugin.setProjectApiKey(value);
      if (!ok) return;
      await finishProjectValidation(previous, previousId, shape.aviso);
    };

    if (store) {
      const secret = new SecretComponent(this.app, setting.controlEl);
      if (secretId) secret.setValue(secretId);
      secret.onChange((id) => {
        void (async () => {
          if (this.keyFeedback?.kind === "project") this.keyFeedback = null;
          if (!id) {
            const ok = await this.plugin.setProjectApiKey("");
            if (ok) {
              new Notice(t("settings.keyUnlinked"));
              this.update();
            }
            return;
          }
          const value = store.getSecret(id)?.trim() ?? "";
          if (!value) {
            new Notice(t("settings.secretEmpty", { id }));
            return;
          }
          await bindLinkedSecret(id, value);
        })();
      });
    } else {
      let captured: TextComponent | null = null;
      setting.addText((text) => {
        captured = text;
        text.inputEl.type = "password";
        text.inputEl.autocomplete = "off";
        text.inputEl.addClass("composio-secret-input");
        text.setPlaceholder(saved ? t("settings.keyPlaceholderSaved") : t("settings.keyPlaceholder"));
      });
      setting.addButton((button) =>
        button.setButtonText(t("settings.save")).setCta().onClick(() => {
          const value = captured?.getValue() ?? "";
          if (!value.trim()) {
            new Notice(
              saved
                ? t("settings.enterNewKey")
                : t("settings.enterKey"),
            );
            return;
          }
          void applyPlaintext(value).then(() => captured?.setValue(""));
        }),
      );
    }

    setting.addButton((button) =>
      button
        .setButtonText(t("settings.createScopedKey"))
        .setTooltip(t("settings.createScopedKeyTip", { url: SCOPED_KEY_DOCS_URL }))
        .onClick(() => {
          openInBrowser(SCOPED_KEY_DASHBOARD_URL);
          new Notice(
            t("settings.createScopedKeyNotice"),
            9000,
          );
        }),
    );

    if (saved) {
      setting.addExtraButton((button) =>
        button
          .setIcon("trash-2")
          .setTooltip(t("settings.deleteKeyTip"))
          .onClick(async () => {
            const ok = await this.plugin.setProjectApiKey("");
            if (!ok) return;
            new Notice(t("settings.keyCleared"));
            this.update();
          }),
      );
    }
  }

  private renderUserRow(setting: Setting): void {
    let captured: TextComponent | null = null;

    setting.addText((text) => {
      captured = text;
      text.setPlaceholder(t("settings.userIdPlaceholder"));
      text.setValue(this.plugin.settings.userId);
      text.inputEl.addEventListener("keydown", (event: KeyboardEvent) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        void this.commitUserId(captured);
      });
      text.inputEl.addEventListener("blur", () => void this.commitUserId(captured));
    });

    setting.addButton((button) =>
      button.setButtonText(t("settings.save")).onClick(() => void this.commitUserId(captured)),
    );

    // No es un login: solo dice con qué user_id de Composio se buscan las
    // cuentas. Esto muestra los que ya existen para no escribirlo a ciegas.
    setting.addExtraButton((button) =>
      button
        .setIcon("search")
        .setTooltip(t("settings.viewUserIdsTip"))
        .onClick(async () => {
          button.setDisabled(true);
          try {
            const accounts = await this.plugin.client.listConnectedAccounts({ projectWide: true });
            const ids = [...new Set(accounts.map((account) => account.user_id))].filter(
              (id): id is string => Boolean(id),
            );
            if (ids.length === 0) {
              new Notice(t("settings.noAccounts"));
              return;
            }
            const labels = [
              ...new Set(
                accounts
                  .map((account) => account.data?.displayName)
                  .filter((name): name is string => Boolean(name)),
              ),
            ];
            new Notice(
              t("common.composioNotice", {
                message: `${ids.join(", ")} · ${labels.join(", ")}`,
              }),
              8000,
            );
          } catch (error) {
            new Notice(t("common.composioNotice", { message: errorMessage(error) }));
          } finally {
            button.setDisabled(false);
          }
        }),
    );
  }

  private async commitUserId(input: TextComponent | null): Promise<void> {
    if (!input) return;
    const value = input.getValue().trim() || "obsidian-user";
    if (value === this.plugin.settings.userId) {
      input.setValue(value);
      return;
    }
    await this.setControlValue("userId", value);
    input.setValue(value);
    new Notice(t("settings.userIdSet", { value }));
    this.update();
  }

  private async testConnection(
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

  private async copyDiagnostic(): Promise<void> {
    const settings = this.plugin.settings;
    const strength = encryptionBackend();
    const secrets = Boolean(this.plugin.secretStore());
    const yes = t("block.yes");
    const no = t("block.no");
    const lines = [
      `Composio Tools ${this.plugin.manifest.version}`,
      `Base URL: ${settings.baseUrl}`,
      `Project API key: ${settings.projectApiKey ? yes : no}`,
      t("diag.store", { value: secrets ? t("settings.secretStorage") : encryptionBackendLabel(strength) }),
      t("diag.legacy", { value: strength }),
      `User ID: ${settings.userId}`,
      `Toolkits: ${settings.toolkits || t("diag.all")}`,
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
}
