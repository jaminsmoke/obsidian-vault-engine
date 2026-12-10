import { asText } from "../../../../core/data";
import { t } from "../../../../core/i18n";
import { parseImageHosts, parseTrustedFolders } from "../../../../core/security/policy/safe-mode";

export type SettingsLike = {
  baseUrl: string;
  userId: string;
  toolkits: string;
  projectId: string;
  projectName: string;
  sessionId: string;
  allowWriteActions: boolean;
  blockCacheTtl: number;
  projectApiKey: string;
  modoSeguro: boolean;
  carpetasConfiables: string[];
  permitirConfirmFalse: boolean;
  dominiosImagenPermitidos: string[];
  workspacesEnabled: boolean;
  assistedInstall: boolean;
  inspectorOnOpen?: boolean;
};

export type ProjectLike = { id: string; name: string };

export type ControlUpdate = {
  /** Hay cambios que deben persistirse con saveSettings(). */
  persist: boolean;
  /** La clave debe pasar por el guardado cifrado del plugin. */
  secret?: "project";
  /** Motivo por el que el valor no se ha aplicado. */
  error?: string;
  /** Host ajeno a Composio que necesita confirmación antes de guardarse. */
  confirmHost?: string;
  /** URL ya normalizada que se aplicará si se confirma el host. */
  pendingBaseUrl?: string;
};

export type BaseUrlCheck = {
  ok: boolean;
  /** Motivo del rechazo; vacío cuando la URL es correcta. */
  motivo: string;
  host: string;
  /** Es una URL https válida pero de un host ajeno: pide confirmación. */
  pideConfirmar: boolean;
};

const COMPOSIO_DOMAIN = "composio.dev";

/**
 * Comprueba el destino al que viajará la API key.
 *
 * Solo acepta https sin credenciales, consulta ni fragmento. Un host que no sea
 * de Composio se puede usar (proxy o instancia propia), pero pide confirmación.
 */
export function validateBaseUrl(texto: string): BaseUrlCheck {
  const raw = asText(texto).trim();
  const reject = (motivo: string): BaseUrlCheck => ({
    ok: false,
    motivo,
    host: "",
    pideConfirmar: false,
  });

  if (!raw) return reject(t("baseUrl.empty"));

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return reject(t("baseUrl.invalid"));
  }
  if (url.protocol !== "https:") return reject(t("baseUrl.https"));
  if (url.username || url.password) {
    return reject(t("baseUrl.credentials"));
  }
  if (url.search) return reject(t("baseUrl.query"));
  if (url.hash) return reject(t("baseUrl.fragment"));

  const host = url.hostname.toLowerCase();
  if (host === COMPOSIO_DOMAIN || host.endsWith(`.${COMPOSIO_DOMAIN}`)) {
    return { ok: true, motivo: "", host, pideConfirmar: false };
  }
  return {
    ok: false,
    motivo: t("baseUrl.foreign", { host }),
    host,
    pideConfirmar: true,
  };
}

/** Quita espacios y barras finales de una URL base. */
export function normalizeBaseUrl(texto: string): string {
  return asText(texto).trim().replace(/\/+$/, "");
}

/** Aplica una URL base ya validada (y confirmada si el host es ajeno). */
export function applyBaseUrl(settings: SettingsLike, texto: string): void {
  settings.baseUrl = normalizeBaseUrl(texto);
  settings.sessionId = "";
}

/** Valor inicial de un control; las claves nunca se devuelven. */
export function readControlValue(settings: SettingsLike, key: string): unknown {
  if (key === "projectApiKey") return "";
  if (key === "carpetasConfiables") return settings.carpetasConfiables.join(", ");
  if (key === "dominiosImagenPermitidos") {
    return settings.dominiosImagenPermitidos.join(", ");
  }
  return (settings as unknown as Record<string, unknown>)[key];
}

/** Aplica un valor de control declarativo a los ajustes, igual que hacía el formulario. */
export function applyControlValue(
  settings: SettingsLike,
  key: string,
  value: unknown,
  projects: ProjectLike[] = [],
): ControlUpdate {
  switch (key) {
    case "projectApiKey":
      return { persist: false, secret: "project" };
    case "baseUrl": {
      const check = validateBaseUrl(asText(value));
      if (!check.ok && !check.pideConfirmar) return { persist: false, error: check.motivo };
      const pendingBaseUrl = normalizeBaseUrl(asText(value));
      if (check.pideConfirmar) {
        return { persist: false, confirmHost: check.host, pendingBaseUrl };
      }
      applyBaseUrl(settings, pendingBaseUrl);
      return { persist: true };
    }
    case "userId":
      settings.userId = asText(value).trim() || "obsidian-user";
      settings.sessionId = "";
      return { persist: true };
    case "toolkits":
      settings.toolkits = asText(value).trim();
      settings.sessionId = "";
      return { persist: true };
    case "projectId":
      settings.projectId = asText(value);
      settings.projectName =
        projects.find((project) => project.id === settings.projectId)?.name ?? "";
      settings.sessionId = "";
      return { persist: true };
    case "projectName":
      settings.projectName = asText(value).trim();
      return { persist: true };
    case "allowWriteActions":
      settings.allowWriteActions = Boolean(value);
      return { persist: true };
    case "assistedInstall":
      settings.assistedInstall = Boolean(value);
      return { persist: true };
    case "inspectorOnOpen":
      settings.inspectorOnOpen = Boolean(value);
      return { persist: true };
    case "modoSeguro":
      settings.modoSeguro = Boolean(value);
      return { persist: true };
    case "permitirConfirmFalse":
      settings.permitirConfirmFalse = Boolean(value);
      return { persist: true };
    case "workspacesEnabled":
      if (Boolean(value) && !settings.projectApiKey.trim()) {
        return {
          persist: false,
          error: t("settings.workspacesNeedKey"),
        };
      }
      settings.workspacesEnabled = Boolean(value);
      return { persist: true };
    case "carpetasConfiables":
      settings.carpetasConfiables = parseTrustedFolders(asText(value));
      return { persist: true };
    case "dominiosImagenPermitidos":
      settings.dominiosImagenPermitidos = parseImageHosts(asText(value));
      return { persist: true };
    case "blockCacheTtl": {
      const raw = asText(value).trim();
      if (!raw) return { persist: false };
      const ttl = Number(raw);
      if (!Number.isFinite(ttl) || ttl < 0) return { persist: false };
      settings.blockCacheTtl = ttl;
      return { persist: true };
    }
    default:
      return { persist: false };
  }
}
