import { parseYaml } from "obsidian";
import { asText } from "../../../../../core/data";
import { t, type MessageKey } from "../../../../../core/i18n";
import { eventKindList, eventKinds, isAutomaticEventKind } from "../../nodes/event-presentation";
import { inputRowsFromSpecs, specsFromInputRows, type InputRow } from "../../nodes/input-rows";
import { parseWorkflowNode } from "../../nodes/parse";
import { formatDuration, weekdayDisplayOrder } from "../../nodes/schedule";
import type { EventKind, EventNode, WorkflowInput } from "../../nodes/types";
import { formActions, formGroup, formRow, type SaveNode } from "./form";

type SpecLabels = { title: MessageKey; add: MessageKey; remove: MessageKey; help?: MessageKey; extra: boolean };

/** Editor de filas nombre/tipo/valor (y opciones o rango) para `inputs` y `vars`. */
function renderSpecRows(
  parent: HTMLElement, initial: Record<string, WorkflowInput> | undefined, labels: SpecLabels,
): () => InputRow[] {
  const box = parent.createDiv({ cls: "ve-details-section" });
  box.createEl("h5", { text: t(labels.title) });
  if (labels.help) box.createEl("p", { text: t(labels.help), cls: "ve-hint" });
  const rowsBox = box.createDiv({ cls: "ve-details-form" });
  const rows: Array<{ read: () => InputRow; row: HTMLDivElement }> = [];
  const addRow = (initialRow: InputRow = { name: "", type: "text", fallback: "", extra: "" }) => {
    const row = rowsBox.createDiv({ cls: labels.extra ? "ve-workflow-var-row has-extra" : "ve-workflow-var-row" });
    const name = row.createEl("input", { type: "text", placeholder: t("wf.details.varName") });
    name.value = initialRow.name;
    const type = row.createEl("select");
    for (const value of ["text", "number", "boolean"] as const) {
      type.createEl("option", { value, text: t(`wf.summary.type.${value}`) }).selected = value === initialRow.type;
    }
    const fallback = row.createEl("input", { type: "text", placeholder: t("wf.details.varDefault") });
    fallback.value = initialRow.fallback;
    const extra = labels.extra
      ? row.createEl("input", { type: "text", placeholder: t("wf.details.inputExtra") })
      : undefined;
    if (extra) extra.value = initialRow.extra;
    const remove = row.createEl("button", { text: t(labels.remove), attr: { type: "button" } });
    const entry = {
      row,
      read: (): InputRow => ({
        name: name.value, type: type.value as WorkflowInput["type"], fallback: fallback.value, extra: extra?.value ?? "",
      }),
    };
    remove.onclick = () => {
      row.remove();
      const at = rows.indexOf(entry);
      if (at >= 0) rows.splice(at, 1);
    };
    rows.push(entry);
  };
  for (const row of inputRowsFromSpecs(initial)) addRow(row);
  const add = box.createEl("button", { text: t(labels.add), attr: { type: "button" } });
  add.onclick = () => addRow();
  return () => rows.map((entry) => entry.read());
}

export function renderEventForm(parent: HTMLElement, node: EventNode, save: SaveNode) {
  const form = parent.createDiv({ cls: "ve-details-form" });
  const event = formRow(form, "event").row.createEl("select");
  for (const value of eventKindList) {
    event.createEl("option", { value, text: eventKinds[value].title }).selected = node.event === value;
  }
  const help = form.createEl("p", { cls: "ve-hint" });
  const risk = form.createEl("p", { text: t("wf.event.automaticRisk"), cls: "ve-hint" });
  const nameRow = formRow(form, "name").row;
  const name = nameRow.createEl("input", { type: "text", placeholder: t("wf.details.eventNamePlaceholder") });
  name.value = node.name ?? "";
  const matchRow = formRow(form, "match").row;
  const match = matchRow.createEl("input", { type: "text", placeholder: t("wf.event.matchPlaceholder") });
  match.value = node.match ?? "";
  const matchHelp = form.createEl("p", { text: t("wf.event.matchHelp"), cls: "ve-hint" });
  const debounceRow = formRow(form, "debounce").row;
  const debounce = debounceRow.createEl("input", { type: "text", placeholder: t("wf.event.debouncePlaceholder") });
  debounce.value = node.debounce !== undefined ? formatDuration(node.debounce) : "";
  const everyRow = formRow(form, "every").row;
  const every = everyRow.createEl("input", { type: "text", placeholder: t("wf.event.everyPlaceholder") });
  every.value = node.every !== undefined ? formatDuration(node.every) : "";
  const timeRow = formRow(form, "time").row;
  const time = timeRow.createEl("input", { type: "text", placeholder: t("wf.event.timePlaceholder") });
  time.value = node.time ?? "";
  const daysRow = formGroup(form, "days").row;
  const daysBox = daysRow.createDiv({ cls: "ve-workflow-days" });
  const dayChecks = weekdayDisplayOrder.map((day) => {
    const label = daysBox.createEl("label", { cls: "ve-workflow-day" });
    const check = label.createEl("input", { type: "checkbox" });
    check.checked = node.days?.includes(day) ?? false;
    label.createSpan({ text: t(`wf.day.${day}`) });
    return { day, check };
  });
  const timingHelp = form.createEl("p", { text: t("wf.event.timingHelp"), cls: "ve-hint" });
  const workflow = formRow(form, "workflow").row.createEl("input", { type: "text", placeholder: t("wf.details.workflowIdPlaceholder") });
  workflow.value = node.workflow ?? "";
  const needsWorkflow = form.createEl("p", { text: t("wf.event.needsWorkflow"), cls: "ve-hint mod-warning" });
  const value = formRow(form, "value").row.createEl("textarea");
  value.value = asText(node.value);
  value.placeholder = t("wf.event.valuePlaceholder");
  value.rows = 3;

  const sync = () => {
    const kind = event.value as EventKind;
    help.setText(eventKinds[kind].help);
    const automatic = isAutomaticEventKind(kind);
    const watchesNotes = kind === "file-open" || kind === "file-modify";
    const timed = kind === "file-modify" || kind === "interval" || kind === "schedule";
    risk.toggle(automatic);
    nameRow.toggle(kind === "custom");
    matchRow.toggle(watchesNotes);
    matchHelp.toggle(watchesNotes);
    debounceRow.toggle(kind === "file-modify");
    everyRow.toggle(kind === "interval");
    timeRow.toggle(kind === "schedule");
    daysRow.toggle(kind === "schedule");
    timingHelp.toggle(timed);
    needsWorkflow.toggle((automatic || kind === "custom") && !workflow.value.trim());
  };
  event.onchange = sync;
  workflow.oninput = sync;
  sync();

  const readInputs = renderSpecRows(form, node.inputs, {
    title: "wf.details.inputs", add: "wf.details.addInput", remove: "wf.details.removeInput", help: "wf.details.inputsHelp", extra: true,
  });
  const readVars = renderSpecRows(form, node.vars, {
    title: "wf.details.variables", add: "wf.details.addVariable", remove: "wf.details.removeVariable", extra: false,
  });

  const editor = formActions(form);
  if (node.legacyStart) {
    editor.addSave(t("wf.event.migrate"), () => save({ type: "event", event: "manual" }, t("wf.event.migrated")), false);
  }
  editor.addSave(t("wf.details.save"), async () => {
    const kind = event.value as EventKind;
    const raw = value.value.trim();
    const days = dayChecks.filter(({ check }) => check.checked).map(({ day }) => day);
    const text = (input: HTMLInputElement) => input.value.trim() || undefined;
    const patch = {
      type: "event",
      event: kind,
      workflow: text(workflow),
      value: raw ? parseYaml(raw) as unknown : undefined,
      name: kind === "custom" ? text(name) : undefined,
      match: kind === "file-open" || kind === "file-modify" ? text(match) : undefined,
      debounce: kind === "file-modify" ? text(debounce) : undefined,
      every: kind === "interval" ? text(every) : undefined,
      time: kind === "schedule" ? text(time) : undefined,
      days: kind === "schedule" && days.length && days.length < 7 ? days : undefined,
      inputs: specsFromInputRows(readInputs(), node.id),
      vars: specsFromInputRows(readVars(), node.id),
    };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
