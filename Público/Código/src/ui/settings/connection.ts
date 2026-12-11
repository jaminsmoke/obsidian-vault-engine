import { Notice, SecretComponent, Setting, TextComponent } from "obsidian";
import { t } from "../../core/i18n";
import { explainComposioError, httpStatus } from "../../core/runtime/errors";
import { noticeError, noticeMessage } from "../../core/runtime/notice";
import { checkKeyShape } from "../../core/security/keys/key-shape";
import { openInBrowser } from "../../core/runtime/open-external";
import {
  SCOPED_KEY_DASHBOARD_URL,
  SCOPED_KEY_DOCS_URL,
} from "../../core/security/keys/scoped-key";
import { groupUserIds } from "../../integrations/others/composio/user-ids";
import { ConfirmMessageModal, UserIdPickerModal } from "../modals";
import type { KeyCapabilityProbe } from "../../integrations/others/composio/scope-probe";
import { localizeSecretControl } from "../../modules/workflows/ui/inspector/field-label";
import type { VaultEngineSettingTab } from "./tab";
import type { ApiKeyScope } from "../../core/plugin-settings";

function keyLast4(key: string): string {
  const trimmed = key.trim();
  return trimmed.length >= 4 ? trimmed.slice(-4) : "••••";
}

export function keyScopeLabel(scope: ApiKeyScope | undefined): string {
  if (scope === "readonly") return t("settings.keyScopeReadonly");
  if (scope === "session") return t("settings.keyScopeSession");
  if (scope === "execute") return t("settings.keyScopeExecute");
  return t("settings.keyScopeUnknown");
}

export function renderKeyRow(
  this: VaultEngineSettingTab,
  setting: Setting,
  saved: boolean,
): void {
  const store = this.plugin.secretStore();
  const secretId = this.plugin.settings.projectApiKeySecretId;

  const noteUndeterminedScope = async (
    probe: KeyCapabilityProbe,
    previousKey: string,
    previousScope: ApiKeyScope | undefined,
  ): Promise<void> => {
    if (
      previousKey === this.plugin.settings.projectApiKey &&
      this.plugin.settings.projectApiKeyScope !== previousScope
    ) {
      this.plugin.settings.projectApiKeyScope = previousScope;
      await this.plugin.saveSettings();
    }
    const text = t("settings.keyScopeUndetermined", { reason: probe.reason ?? "" });
    this.keyFeedback = { kind: "project", ok: false, tone: "warn", text };
    new Notice(text);
  };

  const finishProjectValidation = async (
    previous: string,
    previousId: string,
    shapeAviso?: string,
    previousScope?: ApiKeyScope,
  ): Promise<void> => {
    try {
      const probe = await this.plugin.client.probeKeyCapabilities();
      if (!probe.determined) {
        await noteUndeterminedScope(probe, previous, previousScope);
        this.update();
        return;
      }
      const text =
        shapeAviso ??
        (probe.scope === "readonly"
          ? t("settings.keyValidReadonly")
          : probe.scope === "session"
            ? t("settings.keyValidSession")
            : t("settings.keyValidFeedback"));
      this.keyFeedback = {
        kind: "project",
        ok: true,
        text,
      };
      new Notice(text);
    } catch (error) {
      const message = explainComposioError(error);
      const discard = httpStatus(error) === 401 || httpStatus(error) === 403;
      if (discard) {
        this.plugin.settings.projectApiKey = previous;
        this.plugin.settings.projectApiKeySecretId = previousId;
        this.plugin.settings.projectApiKeyScope = previousScope;
        await this.plugin.saveSettings();
        this.keyFeedback = {
          kind: "project",
          ok: false,
          text: previous
            ? t("settings.keepPreviousWithKey", {
                message,
                last4: keyLast4(previous),
                scope: keyScopeLabel(previousScope),
              })
            : t("settings.keepPrevious", { message }),
        };
      } else {
        this.keyFeedback = {
          kind: "project",
          ok: false,
          text: t("settings.keySavedAnyway", { message }),
        };
      }
      noticeMessage(message);
    }
    this.update();
  };

  const bindLinkedSecret = async (id: string, value: string): Promise<void> => {
    const shape = checkKeyShape(value, "project");
    if (!shape.ok) {
      noticeMessage(shape.motivo ?? t("settings.keyInvalid"));
      return;
    }
    const previous = this.plugin.settings.projectApiKey;
    const previousId = this.plugin.settings.projectApiKeySecretId;
    const previousScope = this.plugin.settings.projectApiKeyScope;
    this.plugin.settings.projectApiKey = value;
    this.plugin.settings.projectApiKeySecretId = id;
    this.plugin.settings.projectApiKeyEncrypted = "";
    this.plugin.settings.projectApiKeyScope = undefined;
    if (previous !== value || previousId !== id) this.plugin.settings.keyRevision += 1;
    this.plugin.settings.sessionId = "";
    this.plugin.clearBlockCache();
    this.plugin.invalidateToolkits();
    this.plugin.invalidateTools();
    await this.plugin.saveSettings();
    await finishProjectValidation(previous, previousId, shape.aviso, previousScope);
  };

  const applyPlaintext = async (value: string): Promise<void> => {
    const shape = checkKeyShape(value, "project");
    if (!shape.ok) {
      noticeMessage(shape.motivo ?? t("settings.keyInvalid"));
      return;
    }
    const previous = this.plugin.settings.projectApiKey;
    const previousId = this.plugin.settings.projectApiKeySecretId;
    const previousScope = this.plugin.settings.projectApiKeyScope;
    const ok = await this.plugin.setProjectApiKey(value);
    if (!ok) return;
    await finishProjectValidation(previous, previousId, shape.aviso, previousScope);
  };

  if (store) {
    const secret = new SecretComponent(this.app, setting.controlEl);
    if (secretId) secret.setValue(secretId);
    localizeSecretControl(setting.controlEl);
    queueMicrotask(() => localizeSecretControl(setting.controlEl));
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
      text.inputEl.addClass("ve-secret-input");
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

  const uncertain = this.plugin.client.scopeProbe?.determined === false;
  if (saved && uncertain) {
    setting.addButton((button) =>
      button.setButtonText(t("settings.retryScope")).onClick(() => {
        void (async () => {
          const previous = this.plugin.settings.projectApiKey;
          const previousScope = this.plugin.settings.projectApiKeyScope;
          try {
            const probe = await this.plugin.client.probeKeyCapabilities();
            if (!probe.determined) {
              await noteUndeterminedScope(probe, previous, previousScope);
            } else {
              const text =
                probe.scope === "readonly"
                  ? t("settings.keyValidReadonly")
                  : probe.scope === "session"
                    ? t("settings.keyValidSession")
                    : t("settings.keyValidFeedback");
              this.keyFeedback = { kind: "project", ok: true, text };
              new Notice(text);
            }
          } catch (error) {
            noticeMessage(explainComposioError(error));
          }
          this.update();
        })();
      }),
    );
  }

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

export function renderUserRow(this: VaultEngineSettingTab, setting: Setting): void {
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
  // P236: enlace con texto bajo la descripción; la lupa sola no se entendía.
  const browse = setting.descEl.createDiv().createEl("button", {
    cls: "ve-inline-link",
    text: t("settings.viewUserIds"),
    attr: { type: "button", title: t("settings.viewUserIdsTip") },
  });
  browse.disabled = !this.plugin.settings.projectApiKey.trim();
  browse.onclick = async () => {
    browse.disabled = true;
    try {
      const accounts = await this.plugin.client.listConnectedAccounts({ projectWide: true });
      const groups = groupUserIds(accounts);
      new UserIdPickerModal(this.app, groups, (userId) => {
        if (!captured) return;
        captured.setValue(userId);
        void this.commitUserId(captured);
      }).open();
    } catch (error) {
      noticeError(error);
    } finally {
      browse.disabled = false;
    }
  };
}

export async function commitUserId(
  this: VaultEngineSettingTab,
  input: TextComponent | null,
): Promise<void> {
  if (!input) return;
  const value = input.getValue().trim() || "obsidian-user";
  const previous = this.plugin.settings.userId;
  if (value === previous) {
    input.setValue(value);
    return;
  }
  input.setValue(previous);
  new ConfirmMessageModal(
    this.app,
    t("settings.userIdConfirmTitle"),
    t("settings.userIdConfirmBody", { previous, next: value }),
    t("settings.userIdConfirm"),
    () => {
      void (async () => {
        await this.setControlValue("userId", value);
        input.setValue(value);
        this.resetAccountsLoadState();
        new Notice(t("settings.userIdSet", { value }));
        this.update();
      })();
    },
    true,
  ).open();
}
