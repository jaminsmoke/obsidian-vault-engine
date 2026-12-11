import { asText } from "../../../../../core/data";
import { t, type MessageKey } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { eventKindList, eventKinds, isAutomaticEventKind } from "../../nodes/families/event/presentation";
import { inputRowsFromSpecs, specsFromInputRows, type InputRow } from "../../nodes/families/event/input-rows";
import type { EventKind, EventNode } from "../../nodes/types";
import { detailArray } from "../ui/array";
import {
  codeControl, durationControl, pathControl, selectControl, textControl, timeControl, weekdaysControl,
} from "../ui/controls";
import { el } from "../ui/dom";
import { detailSection, type DetailSection } from "../ui/section";
import { sectionKey, type PropertyContext } from "./context";
import { hint, property, sectionButton } from "./field";
import { durationText, eventKindPatch } from "./patch";

type EventContext = PropertyContext & { node: EventNode };

const inputTypes = ["text", "number", "boolean"] as const;

/** Lista de entradas o variables: una fila por nombre con tipo, defecto y extra. */
function specArray(
  parent: HTMLElement, context: EventContext, key: "inputs" | "vars",
  labels: { title: MessageKey; help?: MessageKey; extra: boolean },
): DetailSection {
  const error = (section: DetailSection) => {
    const box = section.body.querySelector<HTMLElement>(".ve-details-array-error")
      ?? el(section.body, "div", { cls: "ve-details-prop-error ve-details-array-error", attr: { role: "alert" } });
    return box;
  };
  const list = detailArray<InputRow>(parent, {
    key: sectionKey(context, key), title: t(labels.title), memory: context.memory,
    items: inputRowsFromSpecs(context.node[key]),
    create: () => ({ name: "", type: "text", fallback: "", extra: "" }),
    indexLabel: (item, index) => item.name.trim() || `[${index}]`,
    render: (row, item, _index, changed) => {
      row.classList.add(labels.extra ? "ve-details-spec has-extra" : "ve-details-spec");
      const name = textControl(row, { value: item.name, placeholder: t("wf.details.varName"), onCommit: changed });
      const type = selectControl(row, {
        value: item.type, onCommit: changed,
        choices: inputTypes.map((value) => [value, t(`wf.summary.type.${value}`)] as const),
      });
      const fallback = textControl(row, { value: item.fallback, placeholder: t("wf.details.varDefault"), onCommit: changed });
      const extra = labels.extra
        ? textControl(row, { value: item.extra, placeholder: t("wf.details.inputExtra"), onCommit: changed })
        : undefined;
      context.lockable.push(name, type, fallback, ...(extra ? [extra] : []));
      return () => ({ name: name.get(), type: type.get(), fallback: fallback.get(), extra: extra?.get() ?? "" });
    },
    onChange: (rows) => {
      const box = error(list.section);
      box.hidden = true;
      void (async () => {
        try {
          await context.commit({ [key]: specsFromInputRows(rows, context.node.id) });
        } catch (failure) {
          box.textContent = errorMessage(failure);
          box.hidden = false;
        }
      })();
    },
  });
  if (labels.help) list.section.body.prepend(hint(list.section.body, t(labels.help)));
  return list.section;
}

/** Familia Evento (P249): subtipo y sus campos, entradas y variables. */
export function eventProperties(parent: HTMLElement, context: EventContext): void {
  const { node, raw } = context;
  const kind = node.event;
  const section = detailSection(parent, { key: sectionKey(context, "event"), title: t("wf.details.section.event"), memory: context.memory });
  const body = section.body;
  property<EventKind>(body, context, {
    key: "event", noReset: true,
    control: (cell, commit) => selectControl(cell, {
      value: kind, onCommit: commit, choices: eventKindList.map((value) => [value, eventKinds[value].title] as const),
    }),
    patch: (value) => eventKindPatch(raw, node.id, value, context.parseYaml),
  });
  hint(body, eventKinds[kind].help);
  const automatic = isAutomaticEventKind(kind);
  if (automatic) hint(body, t("wf.event.automaticRisk"));
  if (kind === "custom") {
    property(body, context, {
      key: "name", control: (cell, commit) => textControl(cell, {
        value: node.name, placeholder: t("wf.details.eventNamePlaceholder"), onCommit: commit,
      }),
    });
  }
  if (kind === "file-open" || kind === "file-modify") {
    property(body, context, {
      key: "match", help: t("wf.event.matchHelp"), noReset: true,
      control: (cell, commit) => pathControl(cell, {
        value: node.match, placeholder: t("wf.event.matchPlaceholder"), onCommit: commit,
        suggestions: context.plugin.app.vault.getAllFolders().map((folder) => `${folder.path}/**`).slice(0, 200),
      }),
    });
  }
  if (kind === "file-modify") {
    property(body, context, {
      key: "debounce", control: (cell, commit) => durationControl(cell, {
        value: durationText(raw.debounce, node.debounce), placeholder: t("wf.event.debouncePlaceholder"), onCommit: commit,
      }),
    });
  }
  if (kind === "interval") {
    property(body, context, {
      key: "every", control: (cell, commit) => durationControl(cell, {
        value: durationText(raw.every, node.every), placeholder: t("wf.event.everyPlaceholder"), onCommit: commit,
      }),
    });
  }
  if (kind === "schedule") {
    property(body, context, {
      key: "time", control: (cell, commit) => timeControl(cell, { value: node.time, onCommit: commit }),
    });
    property(body, context, {
      key: "days", control: (cell, commit) => weekdaysControl(cell, { value: node.days, onCommit: commit }),
      toYaml: (days) => days.length && days.length < 7 ? days : undefined,
    });
  }
  if (kind === "file-modify" || kind === "interval" || kind === "schedule") hint(body, t("wf.event.timingHelp"));
  property(body, context, {
    key: "workflow", control: (cell, commit) => textControl(cell, {
      value: node.workflow, placeholder: t("wf.details.workflowIdPlaceholder"), onCommit: commit,
    }),
  });
  if ((automatic || kind === "custom") && !node.workflow) hint(body, t("wf.event.needsWorkflow"), true);
  property(body, context, {
    key: "value", wide: true,
    control: (cell, commit) => codeControl(cell, {
      value: asText(node.value), placeholder: t("wf.event.valuePlaceholder"), rows: 2, onCommit: commit,
    }),
    toYaml: (text) => text.trim() ? context.parseYaml(text) : undefined,
  });
  if (node.legacyStart) {
    sectionButton(body, context, t("wf.event.migrate"), () => {
      void context.commit({ type: "event", event: "manual" }, t("wf.event.migrated")).catch(() => undefined);
    });
  }
  specArray(parent, context, "inputs", { title: "wf.details.inputs", help: "wf.details.inputsHelp", extra: true });
  specArray(parent, context, "vars", { title: "wf.details.variables", extra: false });
}
