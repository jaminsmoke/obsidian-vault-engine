import { asText } from "../blocks/helpers";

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
  orgApiKey: string;
};

export type ProjectLike = { id: string; name: string };

export type ControlUpdate = {
  /** Hay cambios que deben persistirse con saveSettings(). */
  persist: boolean;
  /** La clave debe pasar por el guardado cifrado del plugin. */
  secret?: "project" | "org";
};

/** Valor inicial de un control; las claves nunca se devuelven. */
export function readControlValue(settings: SettingsLike, key: string): unknown {
  if (key === "projectApiKey" || key === "orgApiKey") return "";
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
    case "orgApiKey":
      return { persist: false, secret: "org" };
    case "baseUrl":
      settings.baseUrl = asText(value).trim().replace(/\/+$/, "");
      settings.sessionId = "";
      return { persist: true };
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
