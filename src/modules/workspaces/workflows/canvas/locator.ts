import { parseYaml, type Vault } from "obsidian";
import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";
import { isInvalidWorkflowGraphError, isWorkflowSourceExtension, parseWorkflowDocument } from "./format";
import { workflowSource } from "./graph";
import { WORKSPACES_ROOT, workspaceFolderForFile } from "../../packages/manifest/format";
import { workspaceCheck } from "../../packages/manifest/package";

export type WorkflowTarget = { path: string; event: string; kind: string };
export type WorkflowEntry = WorkflowTarget & { workflow: string };

async function scan(vault: Vault, enabled: boolean): Promise<WorkflowEntry[]> {
  if (!enabled) return [];
  const check = workspaceCheck(vault);
  const files = vault.getFiles().filter((file) => {
    if (!isWorkflowSourceExtension(file.extension)) return false;
    if (!file.path.startsWith(`${WORKSPACES_ROOT}/`)) return false;
    return Boolean(workspaceFolderForFile(file.path, check));
  });
  const entries: WorkflowEntry[] = [];
  for (const file of files) {
    let data: unknown;
    try {
      data = parseWorkflowDocument(await vault.cachedRead(file));
    } catch (error) {
      // Durante una edición puede haber otros archivos todavía sin una definición válida.
      if (error instanceof SyntaxError) continue;
      if (isInvalidWorkflowGraphError(error)) continue;
      throw error;
    }
    if (!isRecord(data) || !Array.isArray(data.nodes)) continue;
    for (const card of data.nodes as unknown[]) {
      if (!isRecord(card) || card.type !== "text" || typeof card.text !== "string") continue;
      try {
        const source = workflowSource(card.text);
        const config: unknown = source === undefined ? undefined : parseYaml(source);
        if (isRecord(config) && (config.type === "event" || config.type === "start")
          && typeof config.workflow === "string" && config.workflow.trim()
          && typeof config.id === "string" && config.id.trim()) {
          const kind = config.type === "start"
            ? "manual"
            : typeof config.event === "string" ? config.event : "manual";
          entries.push({
            workflow: config.workflow.trim(),
            event: config.id.trim(),
            path: file.path,
            kind,
          });
        }
      } catch {
        // El motor valida la definición completa del Canvas al ejecutarlo.
      }
    }
  }
  return entries;
}

/** Workflows con identificador, para el selector del nodo call. Uno por identificador. */
export async function listWorkflows(vault: Vault, enabled = true): Promise<WorkflowEntry[]> {
  const entries = await scan(vault, enabled);
  return entries
    .filter((entry, index) => entries.findIndex((item) => item.workflow === entry.workflow) === index)
    .sort((a, b) => a.workflow.localeCompare(b.workflow));
}

export async function locateWorkflow(
  vault: Vault, id: string, event?: string, enabled = true,
): Promise<WorkflowTarget> {
  const matches = (await scan(vault, enabled)).filter((entry) => entry.workflow === id);
  const paths = new Set(matches.map((item) => item.path));
  if (paths.size > 1) throw new Error(t("wfe.manyFiles", { id }));
  const candidates = event ? matches.filter((item) => item.event === event) : matches;
  if (candidates.length > 1) throw new Error(t("wfe.chooseEvent", { id }));
  if (!candidates.length) throw new Error(
      event
        ? t("wfe.workflowNotFoundEvent", { id, event })
        : t("wfe.workflowNotFound", { id }),
    );
  return { path: candidates[0].path, event: candidates[0].event, kind: candidates[0].kind };
}
