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
  // P260: detiene la ejecución en curso del workflow abierto (corta `Delay` y los pasos siguientes).
  plugin.addCommand({
    id: "stop-workflow-run",
    name: t("wf.cmdStopRun"),
    checkCallback: (checking) => {
      const view = plugin.app.workspace.getMostRecentLeaf()?.view;
      const path = view instanceof WorkflowFileView ? view.file?.path : undefined;
      if (!path || !plugin.workflows.isRunning(path)) return false;
      if (!checking) plugin.workflows.stop(path);
      return true;
    },
  });
}
