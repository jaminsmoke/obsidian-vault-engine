import { setIcon } from "obsidian";
import { t } from "../../i18n";

export type FieldInput = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export function iconButton(
  parent: HTMLElement,
  icon: string,
  label: string,
  onClick: () => void,
): HTMLButtonElement {
  const button = parent.createEl("button", { cls: "composio-icon-button" });
  setIcon(button, icon);
  button.setAttribute("aria-label", label);
  button.setAttribute("title", label);
  button.onclick = onClick;
  return button;
}

export function formatCatalogTime(at: number): string {
  if (!at) return "";
  const date = new Date(at);
  const now = new Date();
  const time = date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  if (date.toDateString() === now.toDateString()) return t("panel.updatedAt", { time });
  const day = date.toLocaleDateString(undefined, { day: "2-digit", month: "2-digit" });
  return t("panel.updatedAtDay", { day, time });
}
