import { parseYaml, stringifyYaml, TextFileView, type App } from "obsidian";
import { rewriteCardInJson, type Yaml } from "./rewrite";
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
): Promise<void> {
  const open = app.workspace.getLeavesOfType("canvas").find((leaf) =>
    leaf.view instanceof TextFileView && leaf.view.file?.path === path);
  const live = getCanvasSurface(open?.view);
  if (live) {
    if (live.canvas.readonly) throw new Error("El Canvas está en modo lectura: no se puede guardar.");
    live.view.setViewData(rewriteCardInJson(live.view.getViewData(), nodeId, patch, nativeYaml), false);
    live.canvas.requestSave();
    return;
  }
  const file = app.vault.getFileByPath(path);
  if (!file) throw new Error("No se encontró el Canvas del workflow.");
  await app.vault.process(file, (data) => rewriteCardInJson(data, nodeId, patch, nativeYaml));
}
