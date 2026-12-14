import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";
import {
  CANVAS_FILE_EXTENSION,
  WORKFLOW_FILE_EXTENSION,
  isFileExtension,
  pathHasExtension,
} from "../../shared/extensions";

export { WORKFLOW_FILE_EXTENSION };

/** Código estable (independiente del idioma) de un archivo sin grafo válido. */
const INVALID_WORKFLOW_GRAPH_CODE = "invalid-workflow-graph";

/** El archivo parsea como JSON pero no contiene un grafo (`nodes`). */
class InvalidWorkflowGraphError extends Error {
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

/** Versión del documento `.workflow` (metadato opcional; los `.canvas` no la llevan). */
export const WORKFLOW_FORMAT_VERSION = 1;

/**
 * Versión mínima de un documento que usa cables de datos (P256). Solo sube
 * cuando el archivo los usa; los documentos sin ellos siguen en la 1.
 */
export const WORKFLOW_DATA_FORMAT_VERSION = 2;

/** Variables del workflow en el documento (P257); vacías se quitan del archivo. */
export function withWorkflowVariables(document: WorkflowDocument, variables: Record<string, unknown>): WorkflowDocument {
  const next: WorkflowDocument = { ...document };
  if (Object.keys(variables).length) next.variables = variables;
  else delete next.variables;
  return next;
}

/** Suscripciones del workflow en el documento (P266); vacías se quitan del archivo. */
export function withWorkflowSubscriptions(document: WorkflowDocument, subscriptions: readonly unknown[]): WorkflowDocument {
  const next: WorkflowDocument = { ...document };
  if (subscriptions.length) next.subscriptions = [...subscriptions];
  else delete next.subscriptions;
  return next;
}

function usesDataFormat(data: WorkflowDocument): boolean {
  // Cables de datos (P256), variables (P257) o suscripciones (P266).
  if (isRecord(data.variables) && Object.keys(data.variables).length > 0) return true;
  if (Array.isArray(data.subscriptions) && data.subscriptions.length > 0) return true;
  return (data.edges ?? []).some((edge) => isRecord(edge) && typeof edge.fromPin === "string" && typeof edge.toPin === "string");
}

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
  return isFileExtension(extension, WORKFLOW_FILE_EXTENSION);
}

function isCanvasExtension(extension: string): boolean {
  return isFileExtension(extension, CANVAS_FILE_EXTENSION);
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
  return pathHasExtension(path, WORKFLOW_FILE_EXTENSION);
}

export function isCanvasPath(path: string): boolean {
  return pathHasExtension(path, CANVAS_FILE_EXTENSION);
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
  const declared = typeof data.composioWorkflowVersion === "number"
    ? data.composioWorkflowVersion
    : WORKFLOW_FORMAT_VERSION;
  const document: WorkflowDocument = {
    ...data,
    nodes: data.nodes,
    composioWorkflowVersion: usesDataFormat(data) ? Math.max(declared, WORKFLOW_DATA_FORMAT_VERSION) : declared,
  };
  // Mismo estilo de indentación que usa Obsidian en muchos Canvas (`\t`).
  return `${JSON.stringify(document, null, "\t")}\n`;
}
