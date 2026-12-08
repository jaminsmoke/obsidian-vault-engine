import type { ComposioSettings } from "../api/composio";

export const DEFAULT_SETTINGS: ComposioSettings = {
  baseUrl: "https://backend.composio.dev/api/v3.1",
  orgApiKey: "",
  projectApiKey: "",
  orgApiKeyEncrypted: "",
  projectApiKeyEncrypted: "",
  orgApiKeySecretId: "",
  projectApiKeySecretId: "",
  keyRevision: 0,
  projectId: "",
  projectName: "",
  userId: "obsidian-user",
  toolkits: "",
  sessionId: "",
  executionSessionId: "",
  executionPolicyHash: "",
  sessionVersion: 1,
  allowWriteActions: false,
  blockCacheTtl: 60,
  modoSeguro: false,
  carpetasConfiables: [],
  permitirConfirmFalse: false,
  dominiosImagenPermitidos: [],
  workspacesEnabled: true,
  /** Avanzado cerrado por defecto; el resto abiertos. */
  gruposPlegados: { advanced: true },
};
