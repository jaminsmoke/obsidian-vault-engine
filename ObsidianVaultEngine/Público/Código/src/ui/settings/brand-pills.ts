import { t } from "../../core/i18n";
import type { SecurityLevel } from "../../core/security/policy/security-card";

/** Nivel visual de una pill de estado de la cabecera de Ajustes (P234). */
export type BrandPillLevel = SecurityLevel | "off";

export type BrandPill = {
  id: "vault" | "composio" | "security";
  level: BrandPillLevel;
  label: string;
  /** Ruta para `openSettingsSection`. */
  target: string;
};

export type BrandPillsInput = {
  /** `null` si la bóveda no tiene Project Vault. */
  vaultIssues: number | null;
  composio: { hasKey: boolean; urlInvalid: boolean };
  security: SecurityLevel;
};

/** Pills de estado en vivo: Project Vault + salud, Composio y seguridad. */
export function buildBrandPills(input: BrandPillsInput): BrandPill[] {
  const { vaultIssues, composio, security } = input;
  const vault: BrandPill =
    vaultIssues === null
      ? { id: "vault", level: "off", label: t("settings.brand.vaultNone"), target: "general/vaults" }
      : vaultIssues === 0
        ? { id: "vault", level: "ok", label: t("settings.brand.vaultOk"), target: "general/vaults" }
        : {
            id: "vault",
            level: "warn",
            label: t("settings.brand.vaultIssues", { count: vaultIssues }),
            target: "general/vaults",
          };
  const composioPill: BrandPill = composio.urlInvalid
    ? { id: "composio", level: "bad", label: t("settings.brand.composioUrl"), target: "connection" }
    : composio.hasKey
      ? { id: "composio", level: "ok", label: t("settings.brand.composioOk"), target: "status" }
      : { id: "composio", level: "warn", label: t("settings.brand.composioMissing"), target: "connection" };
  const securityLabel =
    security === "ok"
      ? t("settings.brand.securityOk")
      : security === "warn"
        ? t("settings.brand.securityWarn")
        : t("settings.brand.securityBad");
  return [
    vault,
    composioPill,
    { id: "security", level: security, label: securityLabel, target: "status" },
  ];
}
