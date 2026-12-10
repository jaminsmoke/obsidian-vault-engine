/** Criterios puros para ofrecer la inserción de marcos (sin DOM de Obsidian). */
export type InsertTargetInput = {
  viewType: string;
  fileExtension: string;
  mode: string;
};

/** Notas Markdown normales en edición; no Canvas, work pages u otras vistas. */
export function isInsertTarget(input: InsertTargetInput): boolean {
  return (
    input.viewType === "markdown" &&
    input.fileExtension.toLowerCase() === "md" &&
    input.mode === "source"
  );
}
