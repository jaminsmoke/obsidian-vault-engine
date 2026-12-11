/** Opciones mínimas para crear un elemento (P248). */
export type ElOptions = { cls?: string; text?: string; attr?: Record<string, string> };

/**
 * Crea un elemento hijo con el documento del padre. El kit Details no usa los
 * atajos `createEl` de Obsidian para poder probarse con happy-dom.
 */
export function el<K extends keyof HTMLElementTagNameMap>(
  parent: HTMLElement, tag: K, options: ElOptions = {},
): HTMLElementTagNameMap[K] {
  const node = parent.ownerDocument.createElement(tag);
  if (options.cls) node.className = options.cls;
  if (options.text !== undefined) node.textContent = options.text;
  for (const [name, value] of Object.entries(options.attr ?? {})) node.setAttribute(name, value);
  parent.appendChild(node);
  return node;
}

let nextId = 0;

/** Id único de elemento para `aria-controls` / `aria-labelledby`. */
export function uniqueId(prefix: string): string {
  nextId += 1;
  return `${prefix}-${nextId}`;
}
