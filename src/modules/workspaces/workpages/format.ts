import { isRecord, optionalText } from "../../../core/data/guards";
import { t } from "../../../core/i18n";
import { isValidBaseRef } from "../workflows/shared/base-ref";
import {
  WORKPAGE_FILE_EXTENSION,
  isFileExtension,
  pathHasExtension,
} from "../workflows/shared/extensions";

export { WORKPAGE_FILE_EXTENSION };

export const WORKPAGE_FORMAT_VERSION = 1;

/** Cabecera de página (V1): título ya va en el documento; aquí banner y subtítulo. */
export type WorkpageHeader = {
  banner?: string;
  subtitle?: string;
};

/** Sección de contenido de la página (no es un nodo de workflow). */
export type WorkpageSection = {
  title: string;
  body?: string;
};

/** Referencia a un workflow embebido en la página (como un panel `type: view`). */
export type WorkpageWorkflowRef = {
  workflow: string;
  /** Identificador del nodo event; `start` se acepta como alias legado. */
  event?: string;
  start?: string;
  label?: string;
  output?: string;
  base?: string;
  with?: Record<string, unknown>;
  publish?: boolean;
};

/**
 * Documento de work page V1: chrome de página + secciones + refs a workflows.
 * El grafo vive en `.workflow`. Sin TS/JS en el archivo.
 */
export type WorkpageDocument = {
  composioWorkpageVersion?: number;
  title: string;
  description?: string;
  header?: WorkpageHeader;
  sections?: WorkpageSection[];
  workflows: WorkpageWorkflowRef[];
};

export function isWorkpageExtension(extension: string): boolean {
  return isFileExtension(extension, WORKPAGE_FILE_EXTENSION);
}

export function isWorkpagePath(path: string): boolean {
  return pathHasExtension(path, WORKPAGE_FILE_EXTENSION);
}

export function workpageFileExtensions(): string[] {
  return [WORKPAGE_FILE_EXTENSION];
}

/** Contenido de un `.workpage`: JSON tipado o Markdown enriquecido. */
export type WorkpageContentKind = "json" | "markdown";

/**
 * Detecta el formato por el texto (no por el nombre del archivo).
 * Ambos gemelos usan extensión `.workpage`.
 */
export function detectWorkpageKind(raw: string): WorkpageContentKind {
  const trimmed = raw.trimStart();
  if (trimmed.startsWith("{")) return "json";
  return "markdown";
}

/** Quita el frontmatter YAML inicial para pintar el cuerpo Markdown. */
export function stripMarkdownFrontmatter(raw: string): string {
  if (!raw.startsWith("---")) return raw;
  const match = raw.match(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/);
  if (!match) return raw;
  return raw.slice(match[0].length).replace(/^\r?\n/, "");
}

/** Ruta de imagen del vault (sin `..` ni esquemas). */
function vaultImagePath(value: unknown, label: string): string | undefined {
  const path = optionalText(value);
  if (!path) return undefined;
  if (path.includes("..") || path.includes("://") || path.startsWith("/")) {
    throw new Error(t("wpe.relativePath", { label }));
  }
  return path;
}

function parseHeader(raw: unknown): WorkpageHeader | undefined {
  if (raw === undefined) return undefined;
  if (!isRecord(raw)) throw new Error(t("wpe.headerObject"));
  const banner = vaultImagePath(raw.banner, "header.banner");
  const subtitle = optionalText(raw.subtitle);
  if (!banner && !subtitle) return undefined;
  return { banner, subtitle };
}

function parseSections(raw: unknown): WorkpageSection[] | undefined {
  if (raw === undefined) return undefined;
  if (!Array.isArray(raw)) throw new Error(t("wpe.sectionsArray"));
  return raw.map((item, index) => {
    if (!isRecord(item)) throw new Error(t("wpe.sectionObject", { index }));
    const title = optionalText(item.title);
    if (!title) throw new Error(t("wpe.sectionTitle", { index }));
    return { title, body: optionalText(item.body) };
  });
}

function parseWorkflowRef(raw: unknown, index: number): WorkpageWorkflowRef {
  if (!isRecord(raw)) {
    throw new Error(t("wpe.refObject", { index }));
  }
  const workflow = optionalText(raw.workflow);
  if (!workflow) {
    throw new Error(t("wpe.refWorkflow", { index }));
  }
  if (raw.with !== undefined && !isRecord(raw.with)) {
    throw new Error(t("wpe.refWith", { index }));
  }
  if (raw.publish !== undefined && typeof raw.publish !== "boolean") {
    throw new Error(t("wpe.refPublish", { index }));
  }
  const base = optionalText(raw.base);
  if (base && !isValidBaseRef(base)) {
    throw new Error(t("wpe.refBase", { index }));
  }
  return {
    workflow,
    event: optionalText(raw.event) ?? optionalText(raw.start),
    start: optionalText(raw.start),
    label: optionalText(raw.label),
    output: optionalText(raw.output),
    base,
    with: isRecord(raw.with) ? raw.with : undefined,
    publish: raw.publish === true ? true : undefined,
  };
}

export function parseWorkpageDocument(raw: string): WorkpageDocument {
  const data = JSON.parse(raw) as unknown;
  if (!isRecord(data)) {
    throw new Error(t("wpe.invalidDocument"));
  }
  const title = optionalText(data.title);
  if (!title) {
    throw new Error(t("wpe.needTitle"));
  }
  if (!Array.isArray(data.workflows)) {
    throw new Error(t("wpe.needWorkflows"));
  }
  return {
    composioWorkpageVersion:
      typeof data.composioWorkpageVersion === "number"
        ? data.composioWorkpageVersion
        : undefined,
    title,
    description: optionalText(data.description),
    header: parseHeader(data.header),
    sections: parseSections(data.sections),
    workflows: data.workflows.map((item, index) => parseWorkflowRef(item, index)),
  };
}

export function serializeWorkpageDocument(data: WorkpageDocument): string {
  if (!data.title?.trim()) {
    throw new Error(t("wpe.serializeNoTitle"));
  }
  if (!Array.isArray(data.workflows)) {
    throw new Error(t("wpe.serializeNoWorkflows"));
  }
  const document: WorkpageDocument = {
    composioWorkpageVersion:
      typeof data.composioWorkpageVersion === "number"
        ? data.composioWorkpageVersion
        : WORKPAGE_FORMAT_VERSION,
    title: data.title.trim(),
    description: data.description?.trim() || undefined,
    header: data.header,
    sections: data.sections,
    workflows: data.workflows,
  };
  return `${JSON.stringify(document, null, "\t")}\n`;
}

/** YAML de un bloque `composio-workflow` tipo view, para reutilizar WorkflowCard. */
export function workpageRefToPanelSource(ref: WorkpageWorkflowRef): string {
  const lines = ["type: view", `workflow: ${ref.workflow}`];
  const event = ref.event ?? ref.start;
  if (event) lines.push(`event: ${event}`);
  if (ref.label) lines.push(`label: ${JSON.stringify(ref.label)}`);
  if (ref.output) lines.push(`output: ${ref.output}`);
  if (ref.base) lines.push(`base: ${JSON.stringify(ref.base)}`);
  if (ref.publish) lines.push("publish: true");
  if (ref.with && Object.keys(ref.with).length > 0) {
    lines.push(`with: ${JSON.stringify(ref.with)}`);
  }
  return lines.join("\n");
}
