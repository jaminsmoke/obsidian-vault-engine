import { t } from "../../../../core/i18n";
import type { WorkflowHost } from "../../host";
import { WorkflowFileView } from "./view";

/**
 * «Añadir nodo de workflow» en el editor propio de `.workflow` (P240). Ya no
 * entra en el Canvas nativo de Obsidian: solo abre la paleta de nodos del
 * editor activo.
 */
export function registerWorkflowCommands(plugin: WorkflowHost): void {
  plugin.addCommand({
    id: "add-workflow-node",
    name: t("wf.cmdAddNode"),
    checkCallback: (checking) => {
      const view = plugin.app.workspace.getMostRecentLeaf()?.view;
      if (!(view instanceof WorkflowFileView)) return false;
      return checking || view.chooseNode();
    },
  });
}
