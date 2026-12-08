import { parseYaml, type Vault } from "obsidian";
import { isRecord } from "../../blocks/helpers";
import { workflowSource } from "./graph";

export type WorkflowTarget = { path: string; start: string };

export async function locateWorkflow(vault: Vault, id: string, start?: string): Promise<WorkflowTarget> {
  const files = vault.getFiles().filter((file) => file.extension === "canvas" && file.path.startsWith("Workflows/"));
  const matches: WorkflowTarget[] = [];
  for (const file of files) {
    let data: unknown;
    try {
      data = JSON.parse(await vault.cachedRead(file));
    } catch (error) {
      // Durante una edición puede haber otros Canvas todavía sin una definición válida.
      if (error instanceof SyntaxError) continue;
      throw error;
    }
    if (!isRecord(data) || !Array.isArray(data.nodes)) continue;
    for (const card of data.nodes as unknown[]) {
      if (!isRecord(card) || card.type !== "text" || typeof card.text !== "string") continue;
      try {
        const source = workflowSource(card.text);
        const config: unknown = source === undefined ? undefined : parseYaml(source);
        if (isRecord(config) && config.type === "start" && typeof config.workflow === "string"
          && config.workflow.trim() === id && typeof config.id === "string") {
          matches.push({ path: file.path, start: config.id.trim() });
        }
      } catch {
        // El motor valida la definición completa del Canvas al ejecutarlo.
      }
    }
  }
  const paths = new Set(matches.map((item) => item.path));
  if (paths.size > 1) throw new Error(`Hay varios Canvas con el identificador ${id}.`);
  const candidates = start ? matches.filter((item) => item.start === start) : matches;
  if (candidates.length > 1) throw new Error(`Indica el nodo de inicio para ${id}.`);
  if (!candidates.length) throw new Error(`No se encontró el workflow ${id}${start ? ` con inicio ${start}` : ""}.`);
  return candidates[0];
}
