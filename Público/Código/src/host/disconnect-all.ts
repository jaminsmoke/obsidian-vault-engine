import { DEFAULT_SETTINGS } from "../integrations/others/composio/settings/default-settings";
import type VaultEnginePlugin from "../main";

/**
 * Borrado local: clave, sesiones y cachés. No revoca cuentas en Composio.
 * Deja el plugin como sin configurar (User ID por defecto).
 */
export async function disconnectAllLocal(this: VaultEnginePlugin): Promise<void> {
  const cleared = await this.setProjectApiKey("");
  if (!cleared) return;

  this.client.resetSession();
  this.settings.userId = DEFAULT_SETTINGS.userId;
  this.settings.sessionId = "";
  this.settings.executionSessionId = "";
  this.settings.executionPolicyHash = "";
  this.tools = [];
  this.toolsLoaded = false;
  this.clearBlockCache();
  await this.clearCaches();
  this.invalidateToolkits();
  this.invalidateTools();
  await this.saveSettings();
}
