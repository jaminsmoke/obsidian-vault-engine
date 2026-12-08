import { isRecord } from "../../blocks/helpers";
import { t } from "../../i18n";

/** Código estable (independiente del idioma) de un archivo sin grafo válido. */
export const INVALID_WORKFLOW_GRAPH_CODE = "invalid-workflow-graph";

/** El archivo parsea como JSON pero no contiene un grafo (`nodes`). */
export class InvalidWorkflowGraphError extends Error {
  readonly code = INVALID_WORKFLOW_GRAPH_CODE;

  constructor() {
    super(t("wfe.invalidGraph"));
    this.name = "InvalidWorkflowGraphError";
  }
}

/** Reconoce el error de grafo inválido sin depender del texto traducido. */
export function isInvalidWorkflowGraphError(error: unknown): boolean {
  return error instanceof InvalidWorkflowGraphError
    || (error instanceof Error && (error as { code?: unknown }).code === INVALID_WORKFLOW_GRAPH_CODE);
}

/** Extensión de archivo de los workflows del plugin (sin el punto). */
export const WORKFLOW_FILE_EXTENSION = "workflow";

/** Extensión nativa de Obsidian que seguimos leyendo. */
export const CANVAS_FILE_EXTENSION = "canvas";

/** Versión del documento `.workflow` (metadato opcional; los `.canvas` no la llevan). */
export const WORKFLOW_FORMAT_VERSION = 1;

/**
 * Documento de grafo compatible con Canvas: mismas tarjetas (`nodes`) y flechas
 * (`edges`). El motor usa `readWorkflowGraph` sobre este objeto.
 */
export type WorkflowDocument = {
  nodes: unknown[];
  edges?: unknown[];
  composioWorkflowVersion?: number;
  [key: string]: unknown;
};

export function isWorkflowExtension(extension: string): boolean {
  return extension.toLowerCase() === WORKFLOW_FILE_EXTENSION;
}

export function isCanvasExtension(extension: string): boolean {
  return extension.toLowerCase() === CANVAS_FILE_EXTENSION;
}

/** True si el archivo puede alojar un grafo de workflow del plugin. */
export function isWorkflowSourceExtension(extension: string): boolean {
  return isWorkflowExtension(extension) || isCanvasExtension(extension);
}

/** Extensiones registradas en el plugin (sin el punto), abiertas con la vista Canvas. */
export function workflowFileExtensions(): string[] {
  return [WORKFLOW_FILE_EXTENSION];
}

export function isWorkflowPath(path: string): boolean {
  return path.toLowerCase().endsWith(`.${WORKFLOW_FILE_EXTENSION}`);
}

export function isCanvasPath(path: string): boolean {
  return path.toLowerCase().endsWith(`.${CANVAS_FILE_EXTENSION}`);
}

export function isWorkflowSourcePath(path: string): boolean {
  return isWorkflowPath(path) || isCanvasPath(path);
}

/**
 * Lee el JSON de un `.workflow` o de un `.canvas` equivalente.
 * Exige `nodes` (array); no exige `composioWorkflowVersion`.
 */
export function parseWorkflowDocument(raw: string): WorkflowDocument {
  // `JSON.parse` propaga `SyntaxError` (igual que al leer un `.canvas`).
  const data = JSON.parse(raw) as unknown;
  if (!isRecord(data) || !Array.isArray(data.nodes)) {
    throw new InvalidWorkflowGraphError();
  }
  return data as WorkflowDocument;
}

/**
 * Serializa un grafo a texto `.workflow`.
 * Conserva el resto de campos del documento y asegura la versión del formato.
 */
export function serializeWorkflowDocument(data: WorkflowDocument): string {
  if (!Array.isArray(data.nodes)) {
    throw new Error(t("wfe.serializeNoNodes"));
  }
  const document: WorkflowDocument = {
    ...data,
    nodes: data.nodes,
    composioWorkflowVersion:
      typeof data.composioWorkflowVersion === "number"
        ? data.composioWorkflowVersion
        : WORKFLOW_FORMAT_VERSION,
  };
  // Mismo estilo de indentación que usa Obsidian en muchos Canvas (`\t`).
  return `${JSON.stringify(document, null, "\t")}\n`;
}
