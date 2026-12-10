import { t } from "../../core/i18n";
import {
  encryptionBackendLabel,
  type EncryptionStrength,
} from "../../core/security/keys/secure";

export type KeyFeedback = { text: string; ok: boolean };

export function storeBadge(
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

export function storeHintText(secrets: boolean, strength: EncryptionStrength): string {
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

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Descripción de la fila con el resultado de la última prueba, si lo hay. */
export function keyDesc(desc: string, feedback: KeyFeedback | null): string | DocumentFragment {
  if (!feedback) return desc;
  const fragment = createFragment();
  fragment.createSpan({ text: desc });
  fragment.createDiv({
    cls: `composio-status-feedback ${feedback.ok ? "is-ok" : "is-error"}`,
    text: feedback.text,
  });
  return fragment;
}
