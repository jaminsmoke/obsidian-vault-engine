import { t } from "../../core/i18n";
import {
  encryptionBackendLabel,
  secretStorageEncryptionState,
  type EncryptionStrength,
} from "../../core/security/keys/secure";

export type KeyFeedback = { text: string; ok: boolean; tone?: "ok" | "warn" | "error" };

export function storeBadge(
  secrets: boolean,
  strength: EncryptionStrength,
): { cls: string; text: string } {
  if (secrets) {
    const state = secretStorageEncryptionState(true, strength);
    if (state === "unencrypted") {
      return { cls: "ve-badge is-yellow", text: t("settings.secretStorageUnencrypted") };
    }
    if (state === "unknown") {
      return { cls: "ve-badge is-yellow", text: t("settings.secretStorageUnknown") };
    }
    if (state === "unverifiable") {
      return { cls: "ve-badge is-gray", text: t("settings.secretStorageUnverifiable") };
    }
    return { cls: "ve-badge is-green", text: t("settings.secretStorage") };
  }
  switch (strength) {
    case "fuerte":
      return { cls: "ve-badge is-green", text: encryptionBackendLabel(strength) };
    case "débil":
      return { cls: "ve-badge is-yellow", text: encryptionBackendLabel(strength) };
    case "desconocido":
      return { cls: "ve-badge is-yellow", text: encryptionBackendLabel(strength) };
    case "ninguno":
      return { cls: "ve-badge is-red", text: t("settings.noStore") };
    default: {
      const _exhaustive: never = strength;
      return _exhaustive;
    }
  }
}

export function storeHintText(secrets: boolean, strength: EncryptionStrength): string {
  if (secrets) {
    const state = secretStorageEncryptionState(true, strength);
    if (state === "unencrypted") {
      return t("settings.storeSecretsUnencrypted", {
        backend: encryptionBackendLabel(strength),
      });
    }
    if (state === "unknown") {
      return t("settings.storeSecretsUnknown", {
        backend: encryptionBackendLabel(strength),
      });
    }
    if (state === "unverifiable") {
      return t("settings.storeSecretsUnverifiable", {
        backend: encryptionBackendLabel(strength),
      });
    }
    return t("settings.storeInSecrets", { legacy: "" });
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

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Trocea `texto con \`código\`` en tramos de texto y de código (P235). */
export function splitInlineCode(text: string): { text: string; code: boolean }[] {
  return text
    .split("`")
    .map((part, index) => ({ text: part, code: index % 2 === 1 }))
    .filter((part) => part.text.length > 0);
}

/** Descripción con los tramos entre comillas invertidas pintados como `<code>`. */
export function richDesc(text: string): DocumentFragment {
  const fragment = createFragment();
  for (const part of splitInlineCode(text)) {
    if (part.code) fragment.createEl("code", { text: part.text });
    else fragment.appendText(part.text);
  }
  return fragment;
}

/**
 * Descripción de la fila con el resultado de la última prueba, si lo hay.
 * `details` pliega el texto largo (permisos recomendados) en un `<details>` (P236).
 */
export function keyDesc(
  desc: string,
  feedback: KeyFeedback | null,
  details?: { summary: string; body: string },
): string | DocumentFragment {
  if (!feedback && !details) return desc;
  const fragment = createFragment();
  fragment.createSpan({ text: desc });
  if (details) {
    const fold = fragment.createEl("details", { cls: "ve-desc-details" });
    fold.createEl("summary", { text: details.summary });
    fold.createDiv({ text: details.body });
  }
  if (!feedback) return fragment;
  const tone = feedback.tone ?? (feedback.ok ? "ok" : "error");
  fragment.createDiv({
    cls: `ve-status-feedback is-${tone}`,
    text: feedback.text,
  });
  return fragment;
}
