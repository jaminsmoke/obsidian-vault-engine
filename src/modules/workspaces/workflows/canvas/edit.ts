import { parseYaml, stringifyYaml, TextFileView, type App } from "obsidian";
import { t } from "../../../../core/i18n";
import { rewriteCardInJson, type Yaml } from "../document/rewrite";
import { getCanvasSurface } from "./native";

const nativeYaml: Yaml = {
  parse: (source) => parseYaml(source) as unknown,
  stringify: (value) => stringifyYaml(value),
};

/**
 * Guarda el cambio en la tarjeta: si el Canvas está abierto se escribe sobre su
 * vista (y Obsidian lo guarda); si no, se edita el archivo de forma atómica.
 */
export async function updateCanvasNode(
  app: App,
  path: string,
  nodeId: string,
  patch: Record<string, unknown>,
  options?: { expected: string; beforeWrite: () => void },
): Promise<void> {
  const rewrite = (source: string) => {
    options?.beforeWrite();
    return rewriteCardInJson(source, nodeId, patch, nativeYaml, options?.expected);
  };
  const open = app.workspace.getLeavesOfType("canvas").find((leaf) =>
    leaf.view instanceof TextFileView && leaf.view.file?.path === path);
  const live = getCanvasSurface(open?.view);
  if (live) {
    if (live.canvas.readonly) throw new Error(t("wfe.canvasReadonly"));
    live.view.setViewData(rewrite(live.view.getViewData()), false);
    live.canvas.requestSave();
    return;
  }
  const file = app.vault.getFileByPath(path);
  if (!file) throw new Error(t("wfe.canvasNotFound"));
  await app.vault.process(file, rewrite);
}
