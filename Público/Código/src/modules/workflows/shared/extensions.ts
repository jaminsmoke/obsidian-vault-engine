/** Extensión de archivo de los workflows del plugin (sin el punto). */
export const WORKFLOW_FILE_EXTENSION = "workflow";

/** Extensión nativa de Obsidian Canvas que seguimos leyendo. */
export const CANVAS_FILE_EXTENSION = "canvas";

/** Extensión de archivo de las work pages (sin el punto). */
export const WORKPAGE_FILE_EXTENSION = "workpage";

/** Extensión de Bases de Obsidian referenciadas desde work pages / paneles. */
export const BASE_FILE_EXTENSION = "base";

export function isFileExtension(extension: string, expected: string): boolean {
  return extension.toLowerCase() === expected;
}

export function pathHasExtension(path: string, expected: string): boolean {
  return path.toLowerCase().endsWith(`.${expected}`);
}

/** Nombre de archivo suelto (sin carpetas) con la extensión dada. */
export function isLocalNamedFile(name: string, extension: string): boolean {
  return (
    !name.includes("/") &&
    !name.includes("\\") &&
    !name.includes("..") &&
    pathHasExtension(name, extension)
  );
}
