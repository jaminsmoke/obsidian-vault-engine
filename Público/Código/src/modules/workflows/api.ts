/**
 * Subconjunto puro de la API pública de workflows (P240): sin Obsidian, para
 * que otros módulos y sus tests lo usen sin cargar la interfaz. `index.ts` lo
 * reexporta; fuera del módulo se importa solo `index.ts` o este archivo.
 */
export { isValidBaseRef } from "./shared/base-ref";
export { WORKPAGE_FILE_EXTENSION, isFileExtension, pathHasExtension } from "./shared/extensions";
export { isWorkflowPath, isWorkflowSourceExtension } from "./kismet/document/format";
