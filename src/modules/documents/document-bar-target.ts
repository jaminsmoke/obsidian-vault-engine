/** Criterios puros para mostrar la document bar (sin DOM de Obsidian). */
export type DocumentBarTargetInput = {
  viewType: string;
  fileExtension: string;
  mode: string;
};

/** Notas Markdown normales en edición; no Canvas, work pages u otras vistas. */
export function isDocumentBarTarget(input: DocumentBarTargetInput): boolean {
  return (
    input.viewType === "markdown" &&
    input.fileExtension.toLowerCase() === "md" &&
    input.mode === "source"
  );
}
