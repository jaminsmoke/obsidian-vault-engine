import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";
import { WORKFLOW_FENCE_PATCH_RE } from "../../shared/fence";

/** YAML inyectable para poder probar la reescritura sin cargar Obsidian. */
export type Yaml = {
  parse: (source: string) => unknown;
  stringify: (value: unknown) => string;
};

const fence = WORKFLOW_FENCE_PATCH_RE;

/** Id del nodo que declara una tarjeta, si tiene uno. */
export function cardNodeId(text: string, yaml: Yaml): string | undefined {
  const match = fence.exec(text);
  if (!match) return undefined;
  try {
    const config = yaml.parse(match[2]);
    return isRecord(config) && typeof config.id === "string" ? config.id.trim() : undefined;
  } catch {
    return undefined;
  }
}

/** Reescribe el bloque del nodo sin tocar el resto del texto de la tarjeta. */
export function patchCardText(
  text: string,
  nodeId: string,
  patch: Record<string, unknown>,
  yaml: Yaml,
): string {
  const match = fence.exec(text);
  if (!match) throw new Error(t("wfe.cardNoNode"));
  const config = yaml.parse(match[2]);
  if (!isRecord(config) || typeof config.id !== "string" || config.id.trim() !== nodeId) {
    throw new Error(t("wfe.cardWrongNode"));
  }
  const next: Record<string, unknown> = { ...config };
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) delete next[key];
    else next[key] = value;
  }
  return replaceCardSource(text, yaml.stringify(next));
}

export function replaceCardSource(text: string, source: string): string {
  const match = fence.exec(text);
  if (!match) throw new Error(t("wfe.cardNoNode"));
  const body = source.trimEnd() + "\n";
  const start = match.index + match[1].length;
  return text.slice(0, start) + body + text.slice(start + match[2].length);
}

/** Aplica el cambio sobre el JSON del Canvas y devuelve otro Canvas. */
export function patchCanvas(
  canvas: unknown,
  nodeId: string,
  patch: Record<string, unknown>,
  yaml: Yaml,
): unknown {
  if (!isRecord(canvas) || !Array.isArray(canvas.nodes)) throw new Error(t("wfe.canvasEmpty"));
  let found = false;
  const nodes = (canvas.nodes as unknown[]).map((card) => {
    if (!isRecord(card) || card.type !== "text" || typeof card.text !== "string") return card;
    if (cardNodeId(card.text, yaml) !== nodeId) return card;
    found = true;
    return { ...card, text: patchCardText(card.text, nodeId, patch, yaml) };
  });
  if (!found) throw new Error(t("wfe.nodeNotFound", { id: nodeId }));
  return { ...canvas, nodes };
}

/** Texto del Canvas con el nodo ya modificado. */
export function canvasText(
  canvas: unknown,
  nodeId: string,
  patch: Record<string, unknown>,
  yaml: Yaml,
): string {
  return JSON.stringify(patchCanvas(canvas, nodeId, patch, yaml), null, "\t");
}

/**
 * Cambia la tarjeta dentro del propio JSON, sin reformatear el resto del Canvas:
 * Obsidian guarda cada tarjeta en una línea y reescribirlo todo ensucia el diff.
 */
export function rewriteCardInJson(
  json: string,
  nodeId: string,
  patch: Record<string, unknown>,
  yaml: Yaml,
  expected?: string,
): string {
  const canvas: unknown = JSON.parse(json);
  const card = isRecord(canvas) && Array.isArray(canvas.nodes)
    ? (canvas.nodes as unknown[]).find((entry): entry is { type: string; text: string } =>
      isRecord(entry) && entry.type === "text" && typeof entry.text === "string"
      && cardNodeId(entry.text, yaml) === nodeId)
    : undefined;
  if (!card) throw new Error(t("wfe.nodeNotFound", { id: nodeId }));
  if (expected !== undefined && fence.exec(card.text)?.[2] !== expected) {
    throw new Error(t("wf.details.staleDraft"));
  }
  const text = patchCardText(card.text, nodeId, patch, yaml);
  const from = JSON.stringify(card.text);
  const at = json.indexOf(from);
  if (at >= 0 && json.indexOf(from, at + 1) < 0) {
    return json.slice(0, at) + JSON.stringify(text) + json.slice(at + from.length);
  }
  return JSON.stringify(patchCanvas(canvas, nodeId, patch, yaml), null, "\t");
}
