import { t } from "../../../../core/i18n";
import { canUseLogicalWorkflows } from "../../../vault-system";
import type { WorkflowHost } from "../../host";
import type { EventNode } from "../../kismet/nodes/types";
import { projectBaseRows } from "../../storage/rows";
import { publishBaseRows } from "../../storage/vault";
import { usesOnlyDefaults } from "./inputs";
import type { WorkflowResult } from "./run";

type PublishRequest = {
  path: string;
  event: EventNode;
  results: Map<string, WorkflowResult>;
  params?: Record<string, unknown>;
  /** Publicación pedida explícitamente aunque cambien los inputs. */
  force: boolean;
  assertScope: () => void;
};

/**
 * Publica la Base del nodo marcado con `base` si la ejecución usa los valores
 * por defecto (o se pide explícitamente). Devuelve la fecha publicada.
 */
export async function publishRunBase(plugin: WorkflowHost, request: PublishRequest): Promise<string | undefined> {
  const bases = [...request.results.values()].filter((result) => result.node.base);
  if (bases.length > 1) throw new Error(t("wfe.oneBase"));
  const publish = request.force || usesOnlyDefaults(request.event, request.params);
  if (bases.length !== 1 || !publish) return undefined;
  if (!canUseLogicalWorkflows(plugin.settings)) {
    throw new Error(t("wfe.logicalOff"));
  }
  const file = plugin.app.vault.getFileByPath(request.path);
  if (!file) throw new Error(t("wfe.workflowFileNotFound"));
  if (!request.event.workflow) throw new Error(t("wfe.needWorkflowId"));
  const publishedAt = new Date().toISOString();
  await publishBaseRows(
    plugin.app, file, projectBaseRows(request.event.workflow, bases[0], publishedAt), request.assertScope,
  );
  return publishedAt;
}
