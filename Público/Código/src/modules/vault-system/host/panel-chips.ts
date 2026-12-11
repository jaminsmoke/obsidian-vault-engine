import { setIcon } from "obsidian";

/** Tono del chip; el CSS lo traduce a los tintes del tema. */
export type VaultChipKind =
  | "track"
  | "publication"
  | "visibility"
  | "lock"
  | "issues"
  | "access"
  | "neutral";

export type VaultChipOptions = {
  kind?: VaultChipKind;
  /** Valor semántico (`remote`, `cloud`, `allow`…) para el CSS. */
  value?: string;
  icon?: string;
  /** Tooltip y etiqueta accesible. */
  title?: string;
};

/**
 * Chip del panel con el lenguaje visual del explorador (P201).
 * Texto siempre visible: el color nunca es el único canal.
 */
export function panelChip(
  parent: HTMLElement,
  text: string,
  options: VaultChipOptions = {},
): HTMLElement {
  const chip = parent.createSpan({ cls: "ve-vault-chip" });
  chip.dataset.kind = options.kind ?? "neutral";
  if (options.value) chip.dataset.value = options.value;
  if (options.title) {
    chip.setAttribute("title", options.title);
    chip.setAttribute("aria-label", options.title);
  }
  if (options.icon) {
    const icon = chip.createSpan({ cls: "ve-vault-chip-icon" });
    setIcon(icon, options.icon);
  }
  chip.createSpan({ cls: "ve-vault-chip-text", text });
  return chip;
}
