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

export type RuleRowsOptions = {
  targetKind: "project" | "zone" | "subvault";
  nodeRole: VaultTreeRole;
  titleApplicable: boolean;
  accessApplicable: boolean;
  draftTitle: string;
  draftAccess: AccessDraft;
  rows: CascadeRow[];
  allowRisk: boolean;
  displayAccess: (value: PublicAccess | undefined) => string;
  scopeLabel: (role: VaultTreeRole) => string;
  onTitleChange: (value: string) => void;
  onAccessChange: (value: AccessDraft) => void;
};

export type RuleRowsRefresh = (rows: CascadeRow[], allowRisk: boolean) => void;

const RULE_ROLES: VaultTreeRole[] = ["project", "zone", "subvault"];

function accessLabel(kind: RuleRowsOptions["targetKind"]): string {
  if (kind === "project") return t("vs.panel.publicAccessDefaultProject");
  if (kind === "zone") return t("vs.panel.publicAccessDefaultZone");
  return t("vs.panel.publicAccess");
}

function accessDesc(kind: RuleRowsOptions["targetKind"]): string {
  if (kind === "project") return t("vs.panel.publicAccessDefaultProjectDesc");
  if (kind === "zone") return t("vs.panel.publicAccessDefaultZoneDesc");
  return t("vs.panel.publicAccessDesc");
}

function accessIcon(value: string | undefined): string {
  if (value === "allow") return "shield-check";
  if (value === "deny") return "shield-x";
  return "corner-up-left";
}

function renderRuleEffective(
  host: HTMLElement,
  row: CascadeRow,
  options: RuleRowsOptions,
): void {
  host.empty();
  if (row.field === "publicAccess") {
    if (row.effective === undefined) {
      panelChip(host, t("vs.panel.valueUnset"), {
        kind: "access",
        value: "unset",
        icon: accessIcon(undefined),
      });
    } else {
      panelChip(host, options.displayAccess(row.effective as PublicAccess), {
        kind: "access",
        value: row.effective,
        icon: accessIcon(row.effective),
      });
    }
  } else {
    host.createSpan({
      cls: "ve-vault-rule-effective-text",
      text: row.effective ?? "—",
    });
  }
  if (row.source) {
    host.createSpan({
      cls: "ve-vault-rule-source",
      text:
        row.source === options.nodeRole
          ? t("vs.panel.sourceOwn")
          : t("vs.panel.sourceInherited", {
              level: options.scopeLabel(row.source),
            }),
    });
  }
}

function renderRuleLine(
  host: HTMLElement,
  row: CascadeRow,
  options: RuleRowsOptions,
): void {
  host.empty();
  const winnerIndex = row.source ? RULE_ROLES.indexOf(row.source) : -1;

  RULE_ROLES.forEach((role, index) => {
    if (index > 0) {
      const track = host.createSpan({ cls: "ve-vault-rule-track" });
      if (index <= winnerIndex) track.dataset.active = "true";
    }
    const raw = row.levels[role];
    const node = host.createDiv({ cls: "ve-vault-rule-node" });
    node.dataset.role = role;
    if (raw !== undefined) node.dataset.defined = "true";
    if (role === options.nodeRole) node.dataset.current = "true";
    if (row.source === role) node.dataset.winner = "true";

    const dot = node.createSpan({ cls: "ve-vault-rule-dot" });
    if (row.source === role) setIcon(dot, "check");
    node.createSpan({
      cls: "ve-vault-rule-node-label",
      text: options.scopeLabel(role),
    });

    const valueHost = node.createSpan({ cls: "ve-vault-rule-node-value" });
    if (raw === undefined) {
      valueHost.setText(
        row.field === "title" && role === "zone"
          ? "—"
          : role === "project"
            ? t("vs.panel.valueUnset")
            : t("vs.panel.valueInherit"),
      );
      valueHost.addClass("is-undefined");
    } else if (row.field === "publicAccess") {
      panelChip(valueHost, options.displayAccess(raw as PublicAccess), {
        kind: "access",
        value: raw,
        icon: accessIcon(raw),
      });
    } else {
      valueHost.setText(raw);
      valueHost.setAttribute("title", raw);
    }
  });
}

type RuleRowHosts = {
  effective: HTMLElement;
  line: HTMLElement;
  warning: HTMLElement | null;
};

/**
 * Filas de reglas (P204): una por campo, siempre visibles; control,
 * línea de herencia y efectivo comparten fila y se refrescan sin
 * reconstruir los controles (el input no pierde el foco al teclear).
 */
export function renderRuleRows(
  parent: HTMLElement,
  options: RuleRowsOptions,
): RuleRowsRefresh {
  const hosts = new Map<CascadeField, RuleRowHosts>();

  const buildRow = (
    field: CascadeField,
    label: string,
    icon: string,
    desc: string,
    applicable: boolean,
  ): void => {
    const rowEl = parent.createDiv({ cls: "ve-vault-rule-row" });
    rowEl.dataset.field = field;
    rowEl.dataset.applicable = String(applicable);

    const head = rowEl.createDiv({ cls: "ve-vault-rule-head" });
    const headIcon = head.createSpan({ cls: "ve-vault-rule-icon" });
    setIcon(headIcon, icon);
    head.createSpan({ cls: "ve-vault-rule-name", text: label });
    const effective = head.createSpan({ cls: "ve-vault-rule-effective" });

    rowEl.createEl("p", { cls: "ve-vault-rule-desc", text: desc });

    const line = rowEl.createDiv({ cls: "ve-vault-rule-line" });
    hosts.set(field, { effective, line, warning: null });
  };

  buildRow(
    "title",
    t("vs.panel.titleField"),
    "type",
    options.titleApplicable
      ? t("vs.panel.titleFieldDesc")
      : t("vs.panel.titleZoneNa"),
    options.titleApplicable,
  );
  buildRow(
    "publicAccess",
    accessLabel(options.targetKind),
    "shield",
    options.accessApplicable
      ? accessDesc(options.targetKind)
      : t("vs.panel.accessNotApplicable"),
    options.accessApplicable,
  );

  const controls = new Map<CascadeField, HTMLElement>();
  for (const rowEl of Array.from(parent.querySelectorAll<HTMLElement>(".ve-vault-rule-row"))) {
    const host = rowEl.createDiv({ cls: "ve-vault-rule-control" });
    controls.set(rowEl.dataset.field as CascadeField, host);
  }

  const titleControl = controls.get("title");
  if (options.titleApplicable && titleControl) {
    const input = titleControl.createEl("input", {
      cls: "ve-vault-rule-input",
      type: "text",
    });
    input.value = options.draftTitle;
    input.setAttribute("aria-label", t("vs.panel.titleField"));
    input.addEventListener("input", () => {
      options.onTitleChange(input.value);
    });
  }

  const accessControl = controls.get("publicAccess");
  if (options.accessApplicable && accessControl) {
    renderAccessSegmented(accessControl, {
      value: options.draftAccess,
      inheritLabel:
        options.targetKind === "project"
          ? t("vs.panel.valueUnset")
          : t("vs.panel.valueInherit"),
      label: accessLabel(options.targetKind),
      onChange: (value) => {
        options.onAccessChange(value);
      },
    });
    const warning = accessControl.createDiv({ cls: "ve-vault-allow-warning" });
    const warningIcon = warning.createSpan({
      cls: "ve-vault-allow-warning-icon",
    });
    setIcon(warningIcon, "alert-triangle");
    warning.createSpan({ text: t("vs.panel.allowWarning") });
    const hostsForField = hosts.get("publicAccess");
    if (hostsForField) hostsForField.warning = warning;
  }

  return (rows, allowRisk) => {
    for (const row of rows) {
      const fieldHosts = hosts.get(row.field);
      if (!fieldHosts) continue;
      renderRuleEffective(fieldHosts.effective, row, options);
      renderRuleLine(fieldHosts.line, row, options);
      fieldHosts.warning?.toggleClass("is-visible", allowRisk);
    }
  };
}
