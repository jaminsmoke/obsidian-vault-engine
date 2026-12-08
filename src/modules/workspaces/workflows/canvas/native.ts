import { TextFileView, type Menu, type View } from "obsidian";

export type Point = { x: number; y: number };
type NativeTextCard = { setColor?: (color: string) => void };
type TextCardInput = {
  pos: Point;
  size: { width: number; height: number };
  text: string;
  focus: boolean;
  save: boolean;
};

/** Canvas pertenece a un plugin interno. Comprobamos los métodos al entrar en él. */
export type NativeCanvas = {
  readonly?: boolean;
  wrapperEl?: HTMLElement;
  showCreationMenu?: (menu: Menu, position: Point, ...rest: unknown[]) => unknown;
  getViewportBBox?: () => { minX: number; minY: number; maxX: number; maxY: number };
  createTextNode: (input: TextCardInput) => NativeTextCard;
  requestSave: () => void;
  selectOnly?: (node: NativeTextCard) => void;
};

export type CanvasSurface = { view: TextFileView; canvas: NativeCanvas; path: string };

export function getCanvasSurface(view: View | undefined): CanvasSurface | undefined {
  if (!(view instanceof TextFileView) || view.getViewType() !== "canvas" || !view.file) return;
  const internal = (view as TextFileView & { canvas?: Partial<NativeCanvas> }).canvas;
  if (typeof internal?.createTextNode !== "function" || typeof internal.requestSave !== "function") return;
  return { view, canvas: internal as NativeCanvas, path: view.file.path };
}

export function canvasCenter(canvas: NativeCanvas): Point | undefined {
  const bounds = canvas.getViewportBBox?.();
  if (!bounds) return;
  const x = (bounds.minX + bounds.maxX) / 2;
  const y = (bounds.minY + bounds.maxY) / 2;
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : undefined;
}

/**
 * Amplía el menú en el mismo evento. En cuanto termina se devuelve el método a
 * su estado original, incluso cuando el menú se ha cancelado.
 */
export function withCanvasMenu(
  canvas: NativeCanvas,
  addEntry: (menu: Menu, position: Point) => void,
): void {
  const original = canvas.showCreationMenu;
  if (!original) return;
  const originalProperty = Object.getOwnPropertyDescriptor(canvas, "showCreationMenu");
  if (originalProperty && !originalProperty.configurable) return;
  if (!originalProperty && !Object.isExtensible(canvas)) return;
  const restore = () => {
    if (canvas.showCreationMenu !== wrapped) return;
    if (originalProperty) Object.defineProperty(canvas, "showCreationMenu", originalProperty);
    else delete canvas.showCreationMenu;
  };
  const wrapped: NonNullable<NativeCanvas["showCreationMenu"]> = function (this: NativeCanvas, menu, position, ...rest) {
    restore();
    const result: unknown = original.call(this, menu, position, ...rest);
    if (Number.isFinite(position?.x) && Number.isFinite(position?.y)) addEntry(menu, position);
    return result;
  };
  Object.defineProperty(canvas, "showCreationMenu", { value: wrapped, writable: true, configurable: true });
  queueMicrotask(restore);
}
