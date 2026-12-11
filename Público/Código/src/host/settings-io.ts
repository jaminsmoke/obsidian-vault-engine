import { Notice } from "obsidian";
import { normalizeLocaleMode, setLocaleMode, t } from "../core/i18n";
import { DEFAULT_SETTINGS, type VaultEngineSettings } from "../core/plugin-settings";
import { isRecord } from "../core/data/guards";
import { noticeMessage } from "../core/runtime/notice";
import { decryptSecret, encryptSecret } from "../core/security/keys/secure";
import { hasLegacyOrgKey, resolveSecretOnLoad, writeSecret } from "../core/security/keys/secrets";
import { normalizeSettingsSection } from "../ui/settings/sections";
import { migrateTemplaterConsent } from "../integrations/obsidian/plugins";
import type VaultEnginePlugin from "../main";

function normalizeGruposPlegados(value: unknown): Record<string, boolean> {
  const base = { ...DEFAULT_SETTINGS.gruposPlegados };
  if (!isRecord(value)) return base;
  const next = { ...base };
  for (const [key, folded] of Object.entries(value)) {
    if (typeof folded === "boolean") next[key] = folded;
  }
  return next;
}

export async function loadSettings(this: VaultEnginePlugin): Promise<void> {
  const data = (await this.loadData()) as Partial<VaultEngineSettings> | null;
  this.settings = Object.assign({}, DEFAULT_SETTINGS, data ?? {});
  // Las sesiones anteriores se crearon con un allowlist de toolkits; se
  // renuevan una vez para que Conexiones muestre todas las apps.
  this.settings.sessionVersion =
    typeof data?.sessionVersion === "number" ? data.sessionVersion : 1;
  this.settings.keyRevision =
    typeof data?.keyRevision === "number" ? data.keyRevision : 0;
  const storedScope = (data as { projectApiKeyScope?: unknown } | null)?.projectApiKeyScope;
  this.settings.projectApiKeyScope =
    storedScope === "readonly" || storedScope === "session" || storedScope === "execute"
      ? storedScope
      : undefined;
  // Modo seguro: activo en vaults nuevos; al migrar se deja desactivado.
  if (data == null) this.settings.modoSeguro = true;
  else if (typeof data.modoSeguro !== "boolean") this.settings.modoSeguro = false;
  if (!Array.isArray(this.settings.carpetasConfiables)) {
    this.settings.carpetasConfiables = [];
  }
  if (!Array.isArray(this.settings.dominiosImagenPermitidos)) {
    this.settings.dominiosImagenPermitidos = [];
  }
  if (typeof this.settings.permitirConfirmFalse !== "boolean") {
    this.settings.permitirConfirmFalse = false;
  }
  if (typeof this.settings.detailsOnOpen !== "boolean") {
    // P247: `inspectorOnOpen` pasó a `detailsOnOpen`; se conserva el valor elegido.
    const legacy = (this.settings as { inspectorOnOpen?: unknown }).inspectorOnOpen;
    this.settings.detailsOnOpen = typeof legacy === "boolean" ? legacy : true;
    delete (this.settings as { inspectorOnOpen?: unknown }).inspectorOnOpen;
  }
  if (typeof this.settings.projectVaultInitSkipped !== "boolean") {
    this.settings.projectVaultInitSkipped = false;
  }
  this.settings.gruposPlegados = normalizeGruposPlegados(data?.gruposPlegados);
  this.settings.settingsSection = normalizeSettingsSection(data?.settingsSection);
  this.settings.localeMode = normalizeLocaleMode(data?.localeMode ?? this.settings.localeMode);
  setLocaleMode(this.settings.localeMode);
  this.settings.projectApiKey = "";

  const store = this.secretStore();
  // Evita compartir el objeto por defecto y migra solo decisiones existentes.
  this.settings.integrations = isRecord(data?.integrations) ? { ...data.integrations } : {};
  let dirty = migrateTemplaterConsent(this.settings);

  const project = resolveSecretOnLoad(
    "project",
    {
      encrypted: data?.projectApiKeyEncrypted?.trim() ?? "",
      secretId: data?.projectApiKeySecretId?.trim() ?? "",
      plaintext: data?.projectApiKey?.trim() ?? "",
    },
    store,
    decryptSecret,
  );
  this.settings.projectApiKey = project.value;
  this.settings.projectApiKeySecretId = project.secretId;
  if (project.clearEncrypted) this.settings.projectApiKeyEncrypted = "";
  if (project.dirty) dirty = true;
  if (project.warning) noticeMessage(project.warning);

  // Org key retirada en 0.5.12; se limpia al cargar hasta 0.6 (por si data.json aún la trae).
  // Cualquier resto de la Organization API key, aunque esté vacío, se reescribe sin campos.
  const legacyOrg = data as
    | { orgApiKey?: string; orgApiKeyEncrypted?: string; orgApiKeySecretId?: string }
    | null;
  if (
    legacyOrg &&
    ("orgApiKey" in legacyOrg ||
      "orgApiKeyEncrypted" in legacyOrg ||
      "orgApiKeySecretId" in legacyOrg)
  ) {
    if (hasLegacyOrgKey(legacyOrg)) writeSecret("org", "", store);
    // `Object.assign` copió los restos del JSON; hay que quitarlos del objeto vivo.
    const stale = this.settings as unknown as Record<string, unknown>;
    delete stale.orgApiKey;
    delete stale.orgApiKeyEncrypted;
    delete stale.orgApiKeySecretId;
    dirty = true;
  }

  // Migración: quien ya tenía clave no ve el asistente al actualizar.
  if (typeof data?.onboardingDone !== "boolean") {
    this.settings.onboardingDone = Boolean(this.settings.projectApiKey.trim());
    dirty = true;
  }
  if (typeof data?.onboardingSkipped !== "boolean") {
    this.settings.onboardingSkipped = false;
    dirty = true;
  }

  if (dirty) await this.saveSettings();
}

export async function saveSettings(this: VaultEnginePlugin): Promise<void> {
  const persisted = {
    ...this.settings,
    projectApiKey: "",
  };
  await this.saveData(persisted);
}

export async function setProjectApiKey(this: VaultEnginePlugin, value: string): Promise<boolean> {
  const trimmed = value.trim();
  const store = this.secretStore();
  const previous = this.settings.projectApiKey;
  if (!trimmed) {
    writeSecret("project", "", store);
    this.settings.projectApiKey = "";
    this.settings.projectApiKeySecretId = "";
    this.settings.projectApiKeyEncrypted = "";
    this.settings.projectApiKeyScope = undefined;
    this.client.clearScopeProbe();
    if (previous) this.settings.keyRevision += 1;
    this.settings.sessionId = "";
    this.clearBlockCache();
    this.clearExecutionLog();
    this.invalidateToolkits();
    this.invalidateTools();
    await this.saveSettings();
    return true;
  }
  const wrote = writeSecret("project", trimmed, store);
  if (wrote.ok) {
    this.settings.projectApiKey = trimmed;
    this.settings.projectApiKeySecretId = wrote.secretId;
    this.settings.projectApiKeyEncrypted = "";
  } else {
    // Respaldo legado mientras SecretStorage no está: no perder la clave.
    const encrypted = encryptSecret(trimmed);
    if (!encrypted) {
      noticeMessage(wrote.warning);
      return false;
    }
    this.settings.projectApiKey = trimmed;
    this.settings.projectApiKeySecretId = "";
    this.settings.projectApiKeyEncrypted = encrypted;
    new Notice(t("main.legacySaved"));
  }
  if (previous !== trimmed) {
    this.settings.keyRevision += 1;
    this.settings.projectApiKeyScope = undefined;
    this.client.clearScopeProbe();
  }
  this.settings.sessionId = "";
  this.clearBlockCache();
  this.clearExecutionLog();
  this.invalidateToolkits();
  this.invalidateTools();
  await this.saveSettings();
  return true;
}
