import { setIcon } from "obsidian";
import { t } from "../../../core/i18n";
import type { CascadeField, CascadeRow } from "../model/cascade";
import type { PublicAccess } from "../model/types";
import type { VaultTreeRole } from "../model/tree";
import { panelChip } from "./panel-chips";

export type AccessDraft = PublicAccess | undefined;

export type SegmentedAccessOptions = {
  value: AccessDraft;
  inheritLabel: string;
  label: string;
  onChange: (value: AccessDraft) => void;
};

type SegmentEntry = { value: AccessDraft; label: string; icon: string };

/**
 * Control segmentado de tres opciones (P202): foco visible, flechas y
 * texto además del color. `undefined` = heredar / sin definir.
 */
export function renderAccessSegmented(
  parent: HTMLElement,
  options: SegmentedAccessOptions,
): void {
  const group = parent.createDiv({ cls: "ve-vault-segmented" });
  group.setAttribute("role", "radiogroup");
  group.setAttribute("aria-label", options.label);

  const entries: SegmentEntry[] = [
    { value: undefined, label: options.inheritLabel, icon: "corner-up-left" },
    { value: "deny", label: t("vs.panel.publicAccessDeny"), icon: "shield-x" },
    { value: "allow", label: t("vs.panel.publicAccessAllow"), icon: "shield-check" },
  ];
  const buttons: HTMLButtonElement[] = [];

  const select = (value: AccessDraft, focus: boolean): void => {
    options.onChange(value);
    buttons.forEach((button, index) => {
      const selected = entries[index].value === value;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-checked", String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && focus) button.focus();
    });
  };

  entries.forEach((entry, index) => {
    const selected = entry.value === options.value;
    const button = group.createEl("button", {
      cls: "ve-vault-segment",
      type: "button",
    });
    button.dataset.value = entry.value ?? "inherit";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", String(selected));
    button.tabIndex = selected ? 0 : -1;
    if (selected) button.addClass("is-selected");
    const icon = button.createSpan({ cls: "ve-vault-segment-icon" });
    setIcon(icon, entry.icon);
    button.createSpan({ text: entry.label });
    button.addEventListener("click", () => select(entry.value, false));
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const next = (index + delta + entries.length) % entries.length;
      select(entries[next].value, true);
    });
    buttons.push(button);
  });
}

export type LiveCascadeOptions = {
  rows: CascadeRow[];
  nodeRole: VaultTreeRole;
  displayAccess: (value: PublicAccess | undefined) => string;
  scopeLabel: (role: VaultTreeRole) => string;
};

function fieldLabel(field: CascadeField): string {
  return field === "title"
    ? t("vs.panel.titleField")
    : t("vs.panel.publicAccess");
}

/** Cascada en vivo: niveles, nivel abierto destacado y efectivo del borrador. */
export function renderLiveCascade(
  parent: HTMLElement,
  options: LiveCascadeOptions,
): void {
  const wrap = parent.createDiv({ cls: "ve-vault-live-cascade" });
  const roles: VaultTreeRole[] = ["project", "zone", "subvault"];

  for (const row of options.rows) {
    const rowEl = wrap.createDiv({ cls: "ve-vault-live-row" });
    rowEl.dataset.field = row.field;
    rowEl.createSpan({
      cls: "ve-vault-live-field",
      text: fieldLabel(row.field),
    });

    const trail = rowEl.createDiv({ cls: "ve-vault-live-trail" });
    roles.forEach((role, index) => {
      if (index > 0) {
        trail.createSpan({ cls: "ve-vault-live-sep", text: "──" });
      }
      const raw = row.levels[role];
      const text =
        raw === undefined
          ? "—"
          : row.field === "publicAccess"
            ? options.displayAccess(raw as PublicAccess)
            : raw;
      const level = trail.createSpan({ cls: "ve-vault-live-level", text });
      level.dataset.role = role;
      if (role === options.nodeRole) level.dataset.current = "true";
    });

    const result = rowEl.createDiv({ cls: "ve-vault-live-result" });
    if (row.effective === undefined) {
      result.createSpan({ cls: "ve-vault-live-value", text: "—" });
    } else if (row.field === "publicAccess") {
      panelChip(result, options.displayAccess(row.effective as PublicAccess), {
        kind: "access",
        value: row.effective,
      });
    } else {
      result.createSpan({ cls: "ve-vault-live-value", text: row.effective });
    }
    if (row.source) {
      result.createSpan({
        cls: "ve-vault-live-source",
        text:
          row.source === options.nodeRole
            ? t("vs.panel.sourceOwn")
            : t("vs.panel.sourceInherited", {
                level: options.scopeLabel(row.source),
              }),
      });
    }
  }
}
