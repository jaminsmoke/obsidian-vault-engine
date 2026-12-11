import { t } from "../../i18n";
import {
  encryptionBackendLabel,
  secretStorageEncryptionState,
  type EncryptionStrength,
} from "../keys/secure";
import type { BaseUrlCheck } from "../../../integrations/others/composio/settings/settings";

export type SecurityLevel = "ok" | "warn" | "bad";

export type SecurityRow = {
  id: string;
  level: SecurityLevel;
  label: string;
  detail: string;
  actionLabel?: string;
  actionId?: "open-settings" | "open-docs" | "open-view";
};

export type SecurityCardInput = {
  hasKey: boolean;
  secrets: boolean;
  strength: EncryptionStrength;
  allowWriteActions: boolean;
  toolkits: string;
  urlCheck: BaseUrlCheck;
};

function levelClass(level: SecurityLevel): string {
  switch (level) {
    case "ok":
      return "is-ok";
    case "warn":
      return "is-warn";
    case "bad":
      return "is-bad";
    default: {
      const _exhaustive: never = level;
      return _exhaustive;
    }
  }
}

export { levelClass as securityLevelClass };

/** Filas de la tarjeta de seguridad (semáforo) a partir del estado actual. */
export function buildSecurityRows(input: SecurityCardInput): SecurityRow[] {
  const rows: SecurityRow[] = [];

  rows.push(storeRow(input.secrets, input.strength));
  rows.push(scopeRow(input.hasKey));
  rows.push(writeRow(input.allowWriteActions));
  rows.push(toolkitsRow(input.toolkits));
  rows.push(urlRow(input.urlCheck));

  return rows;
}

function storeRow(secrets: boolean, strength: EncryptionStrength): SecurityRow {
  const state = secretStorageEncryptionState(secrets, strength);
  const backend = encryptionBackendLabel(strength);
  switch (state) {
    case "encrypted":
      return {
        id: "store",
        level: "ok",
        label: t("security.storeLabel"),
        detail: secrets
          ? t("security.storeSecretsOk")
          : t("security.storeLegacyStrong"),
        actionLabel: t("security.actionSettings"),
        actionId: "open-settings",
      };
    case "unencrypted":
      return {
        id: "store",
        level: "warn",
        label: t("security.storeLabel"),
        detail: secrets
          ? t("security.storeUnencrypted", { backend })
          : t("security.storeLegacyWeak"),
        actionLabel: t("security.actionSettings"),
        actionId: "open-settings",
      };
    case "unknown":
      return {
        id: "store",
        level: "warn",
        label: t("security.storeLabel"),
        detail: secrets
          ? t("security.storeUnknownEncryption", { backend })
          : t("security.storeLegacyUnknown"),
        actionLabel: t("security.actionSettings"),
        actionId: "open-settings",
      };
    case "unverifiable":
      return {
        id: "store",
        level: "ok",
        label: t("security.storeLabel"),
        detail: t("security.storeUnverifiable", { backend }),
        actionLabel: t("security.actionSettings"),
        actionId: "open-settings",
      };
    case "unavailable":
      return {
        id: "store",
        level: "bad",
        label: t("security.storeLabel"),
        detail: t("security.storeNone"),
        actionLabel: t("security.actionSettings"),
        actionId: "open-settings",
      };
    default: {
      const _exhaustive: never = state;
      return _exhaustive;
    }
  }
}

function scopeRow(hasKey: boolean): SecurityRow {
  if (!hasKey) {
    return {
      id: "scope",
      level: "bad",
      label: t("security.scopeLabel"),
      detail: t("security.scopeMissing"),
      actionLabel: t("security.actionOnboarding"),
      actionId: "open-settings",
    };
  }
  return {
    id: "scope",
    level: "warn",
    label: t("security.scopeLabel"),
    detail: t("security.scopeUnknown"),
    actionLabel: t("security.actionScopedDocs"),
    actionId: "open-docs",
  };
}

function writeRow(allowWrite: boolean): SecurityRow {
  if (allowWrite) {
    return {
      id: "write",
      level: "warn",
      label: t("security.writeLabel"),
      detail: t("security.writeOn"),
      actionLabel: t("security.actionSettings"),
      actionId: "open-settings",
    };
  }
  return {
    id: "write",
    level: "ok",
    label: t("security.writeLabel"),
    detail: t("security.writeOff"),
    actionLabel: t("security.actionSettings"),
    actionId: "open-settings",
  };
}

function toolkitsRow(toolkits: string): SecurityRow {
  const list = toolkits
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  if (list.length === 0) {
    return {
      id: "toolkits",
      level: "warn",
      label: t("security.toolkitsLabel"),
      detail: t("security.toolkitsAll"),
      actionLabel: t("security.actionSettings"),
      actionId: "open-settings",
    };
  }
  return {
    id: "toolkits",
    level: "ok",
    label: t("security.toolkitsLabel"),
    detail: t("security.toolkitsLimited", { count: list.length, list: list.join(", ") }),
    actionLabel: t("security.actionSettings"),
    actionId: "open-settings",
  };
}

function urlRow(urlCheck: BaseUrlCheck): SecurityRow {
  if (urlCheck.ok) {
    return {
      id: "url",
      level: "ok",
      label: t("security.urlLabel"),
      detail: t("security.urlOk", { host: urlCheck.host }),
      actionLabel: t("security.actionSettings"),
      actionId: "open-settings",
    };
  }
  if (urlCheck.pideConfirmar) {
    return {
      id: "url",
      level: "warn",
      label: t("security.urlLabel"),
      detail: t("security.urlForeign", { host: urlCheck.host }),
      actionLabel: t("security.actionSettings"),
      actionId: "open-settings",
    };
  }
  return {
    id: "url",
    level: "bad",
    label: t("security.urlLabel"),
    detail: t("security.urlBad", { reason: urlCheck.motivo }),
    actionLabel: t("security.actionSettings"),
    actionId: "open-settings",
  };
}

/** Semáforo global: el peor nivel de las filas. */
export function overallSecurityLevel(rows: SecurityRow[]): SecurityLevel {
  if (rows.some((row) => row.level === "bad")) return "bad";
  if (rows.some((row) => row.level === "warn")) return "warn";
  return "ok";
}
