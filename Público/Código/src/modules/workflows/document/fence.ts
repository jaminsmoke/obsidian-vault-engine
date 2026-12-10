/** Fence canónica al escribir nodos de workflow. */
export const WORKFLOW_FENCE_LANG = "ve-workflow";

/** Lenguajes aceptados al leer (legado `composio-workflow` + actual). */
export const WORKFLOW_FENCE_LANGS = ["composio-workflow", "ve-workflow"] as const;

const langs = WORKFLOW_FENCE_LANGS.join("|");

/** Regex global (matchAll) para extraer el cuerpo del fence. */
export const WORKFLOW_FENCE_BODY_RE = new RegExp(
  `^ {0,3}\`\`\`(?:${langs})[ \\t]*\\r?\\n([\\s\\S]*?)^ {0,3}\`\`\`[ \\t]*\\r?$`,
  "gm",
);

/** Regex anclada (patch/rewrite) con grupos: open, body. */
export const WORKFLOW_FENCE_PATCH_RE = new RegExp(
  `^( {0,3}\`\`\`(?:${langs})[ \\t]*\\r?\\n)([\\s\\S]*?)^( {0,3}\`\`\`[ \\t]*\\r?)$`,
  "m",
);

/** Abre un bloque fence con el lenguaje canónico. */
export function openWorkflowFence(...bodyLines: string[]): string {
  return ["```" + WORKFLOW_FENCE_LANG, ...bodyLines, "```"].join("\n");
}
