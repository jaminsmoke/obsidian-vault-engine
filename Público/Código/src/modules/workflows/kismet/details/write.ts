import { parseYaml, stringifyYaml, type App } from "obsidian";
import { t } from "../../../../core/i18n";
import { rewriteCardInJson, type Yaml } from "../document/rewrite";

const nativeYaml: Yaml = {
  parse: (source) => parseYaml(source) as unknown,
  stringify: (value) => stringifyYaml(value),
};

/**
 * Guarda el cambio de una tarjeta cuando el editor del workflow no está abierto:
 * reescribe solo esa tarjeta del archivo de forma atómica (P240).
 */
export async function writeWorkflowNode(
  app: App,
  path: string,
  nodeId: string,
  patch: Record<string, unknown>,
  options?: { expected: string; beforeWrite: () => void },
): Promise<void> {
  const file = app.vault.getFileByPath(path);
  if (!file) throw new Error(t("wfe.workflowFileNotFound"));
  await app.vault.process(file, (source) => {
    options?.beforeWrite();
    return rewriteCardInJson(source, nodeId, patch, nativeYaml, options?.expected);
  });
}

/**
 * Id del workflow en todos sus eventos con el editor cerrado (P250): una sola
 * escritura atómica del archivo.
 */
export async function writeWorkflowId(
  app: App, path: string, eventIds: readonly string[], workflow: string | undefined, beforeWrite: () => void,
): Promise<void> {
  const file = app.vault.getFileByPath(path);
  if (!file) throw new Error(t("wfe.workflowFileNotFound"));
  await app.vault.process(file, (source) => {
    beforeWrite();
    return eventIds.reduce((json, id) => rewriteCardInJson(json, id, { workflow }, nativeYaml), source);
  });
}
