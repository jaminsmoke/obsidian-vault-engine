import { parseYaml, type App, type TextFileView } from "obsidian";
import { t } from "../../../../core/i18n";
import { isWorkflowSourceExtension, parseWorkflowDocument } from "../../kismet/document/format";
import { readWorkflowGraph, type WorkflowGraph } from "../../kismet/document/graph";

/** Lee el grafo de un `.workflow`; si la vista lo tiene abierto, usa su texto sin guardar. */
export async function readWorkflowFile(app: App, path: string, view?: TextFileView): Promise<WorkflowGraph> {
  const file = app.vault.getFileByPath(path);
  if (!file || !isWorkflowSourceExtension(file.extension)) {
    throw new Error(t("wf.details.notFound"));
  }
  const source = view?.file?.path === path ? view.getViewData() : await app.vault.read(file);
  return readWorkflowGraph(
    parseWorkflowDocument(source),
    (text) => parseYaml(text) as unknown,
  );
}
