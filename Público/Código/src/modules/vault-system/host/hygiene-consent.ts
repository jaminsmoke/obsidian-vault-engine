import { Modal, Setting, type App } from "obsidian";
import { t } from "../../../core/i18n";
import type { ProjectVaultHygieneConsent } from "../../../core/plugin-settings";
import type VaultEnginePlugin from "../../../main";
import { normalizeHygieneConsent } from "../hygiene/consent";
import { applyProjectVaultHygiene, pendingProjectVaultHygiene } from "./hygiene";

export { hygieneAllowed, normalizeHygieneConsent } from "../hygiene/consent";

type Choice = ProjectVaultHygieneConsent;

class HygieneConsentModal extends Modal {
  constructor(
    app: App,
    private readonly choose: (choice: Choice) => void,
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h2", { text: t("vs.hygiene.title") });
    contentEl.createEl("p", { text: t("vs.hygiene.body") });

    new Setting(contentEl)
      .addButton((button) =>
        button.setButtonText(t("vs.hygiene.never")).onClick(() => this.choose("denied")),
      )
      .addButton((button) =>
        button.setButtonText(t("vs.hygiene.now")).onClick(() => this.choose("ask")),
      )
      .addButton((button) =>
        button
          .setButtonText(t("vs.hygiene.apply"))
          .setCta()
          .onClick(() => this.choose("granted")),
      );
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

function askHygieneConsent(plugin: VaultEnginePlugin): Promise<Choice> {
  return new Promise((resolve) => {
    const modal = new HygieneConsentModal(plugin.app, (choice) => {
      modal.close();
      resolve(choice);
    });
    modal.open();
  });
}

/**
 * Resuelve el consentimiento. Con «ask» abre el modal y guarda la decisión
 * duradera; «Ahora no» deja el estado en «ask» para volver a preguntar.
 */
export async function ensureHygieneConsent(plugin: VaultEnginePlugin): Promise<boolean> {
  const state = normalizeHygieneConsent(plugin.settings.projectVaultHygieneConsent);
  if (state !== "ask") return state === "granted";

  const choice = await askHygieneConsent(plugin);
  if (choice === "ask") return false;
  plugin.settings.projectVaultHygieneConsent = choice;
  await plugin.saveSettings();
  return choice === "granted";
}

let promptedThisSession = false;

/**
 * Al detectar un Project Vault con cambios pendientes, pregunta una vez por
 * sesión. No escribe nada hasta que el usuario acepta.
 */
export function promptHygieneConsentOnce(plugin: VaultEnginePlugin): void {
  if (promptedThisSession) return;
  if (normalizeHygieneConsent(plugin.settings.projectVaultHygieneConsent) !== "ask") return;
  const pending = pendingProjectVaultHygiene(plugin.app);
  if (!pending.filtersAdded.length && !pending.showUnsupportedFiles) return;
  promptedThisSession = true;
  window.setTimeout(() => {
    void ensureHygieneConsent(plugin).then((allowed) => {
      if (allowed) applyProjectVaultHygiene(plugin.app);
    });
  }, 1200);
}

/** Solo para tests. */
export function resetHygienePromptForTests(): void {
  promptedThisSession = false;
}
