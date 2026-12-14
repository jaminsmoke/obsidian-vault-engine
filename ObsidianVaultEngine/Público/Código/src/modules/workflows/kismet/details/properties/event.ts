import { asText } from "../../../../../core/data";
import { t, type MessageKey } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { eventKindList, eventKinds, isAutomaticEventKind } from "../../nodes/families/event/presentation";
import { inputRowsFromSpecs, specsFromInputRows, type InputRow } from "../../nodes/families/event/input-rows";
import type { EventKind, EventNode } from "../../nodes/types";
import { detailArray, indexLabel } from "../ui/array";
import {
  codeControl, durationControl, pathControl, selectControl, textControl, timeControl, weekdaysControl,
} from "../ui/controls";
import { detailSection } from "../ui/section";
import { sectionKey, type PropertyContext } from "./context";
import { actionRow, hint, property } from "./field";
import { durationText, eventKindPatch } from "./patch";

type EventContext = PropertyContext & { node: EventNode };

const inputTypes = ["text", "number", "boolean"] as const;

/**
 * Entradas o variables como array tipo Unreal (P254): un subbloque por
 * elemento con `Nombre`, `Tipo`, `Valor predeterminado` y, en entradas,
 * `Opciones`.
 */
function specArray(
  parent: HTMLElement, context: EventContext, key: "inputs" | "vars",
  labels: { title: MessageKey; help?: MessageKey; extra: boolean },
): void {
  const list = detailArray<InputRow>(parent, {
    key: sectionKey(context, key), title: t(labels.title), help: labels.help ? t(labels.help) : undefined,
    memory: context.memory, items: inputRowsFromSpecs(context.node[key]),
    create: () => ({ name: "", type: "text", fallback: "", extra: "" }),
    indexLabel: (item, index) => item.name.trim() || indexLabel(index),
    render: (item, row, _index, changed) => {
      const name = textControl(item.field(t("wf.details.varName"), "name"), {
        value: row.name, placeholder: t("wf.details.varName"), onCommit: changed,
      });
      const type = selectControl(item.field(t("wf.details.varType"), "type"), {
        value: row.type, onCommit: changed,
        choices: inputTypes.map((value) => [value, t(`wf.summary.type.${value}`)] as const),
      });
      const fallback = textControl(item.field(t("wf.details.varDefault"), "default"), {
        value: row.fallback, placeholder: t("wf.details.varDefault"), onCommit: changed,
      });
      const extra = labels.extra
        ? textControl(item.field(t("wf.details.inputOptions"), "extra"), {
          value: row.extra, placeholder: t("wf.details.inputExtra"), onCommit: changed,
        })
        : undefined;
      context.lockable.push(name, type, fallback, ...(extra ? [extra] : []));
      return () => ({ name: name.get(), type: type.get(), fallback: fallback.get(), extra: extra?.get() ?? "" });
    },
    onChange: (rows) => {
      list.setError();
      void context.commit({ [key]: specsFromInputRows(rows, context.node.id) })
        .catch((failure: unknown) => list.setError(errorMessage(failure)));
    },
  });
}

/**
 * Familia Evento (P254, orden canónico): «Disparo» con el subtipo, sus
 * campos propios, el workflow y el nombre (custom); después «Datos» con
 * parámetros, variables y valor inicial.
 */
export function eventProperties(parent: HTMLElement, context: EventContext): void {
  const { node, raw } = context;
  const kind = node.event;
  const section = detailSection(parent, { key: sectionKey(context, "trigger"), title: t("wf.details.section.trigger"), memory: context.memory });
  const body = section.body;
  property<EventKind>(body, context, {
    key: "event", label: t("wf.details.subtype"), help: eventKinds[kind].help, noReset: true,
    control: (cell, commit) => selectControl(cell, {
      value: kind, onCommit: commit, choices: eventKindList.map((value) => [value, eventKinds[value].title] as const),
    }),
    patch: (value) => eventKindPatch(raw, node.id, value, context.parseYaml),
  });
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
      key: "debounce", help: t("wf.event.timingHelp"), control: (cell, commit) => durationControl(cell, {
        value: durationText(raw.debounce, node.debounce), placeholder: t("wf.event.debouncePlaceholder"), onCommit: commit,
      }),
    });
  }
  if (kind === "interval") {
    property(body, context, {
      key: "every", help: t("wf.event.timingHelp"), control: (cell, commit) => durationControl(cell, {
        value: durationText(raw.every, node.every), placeholder: t("wf.event.everyPlaceholder"), onCommit: commit,
      }),
    });
  }
  if (kind === "schedule") {
    property(body, context, {
      key: "time", help: t("wf.event.timingHelp"), control: (cell, commit) => timeControl(cell, { value: node.time, onCommit: commit }),
    });
    property(body, context, {
      key: "days", tall: true, control: (cell, commit) => weekdaysControl(cell, { value: node.days, onCommit: commit }),
      toYaml: (days) => days.length && days.length < 7 ? days : undefined,
    });
  }
  const automatic = isAutomaticEventKind(kind);
  property(body, context, {
    key: "workflow", help: t("wf.details.workflowIdHelp"), control: (cell, commit) => textControl(cell, {
      value: node.workflow, placeholder: t("wf.details.workflowIdPlaceholder"), onCommit: commit,
    }),
  });
  if ((automatic || kind === "custom") && !node.workflow) hint(body, t("wf.event.needsWorkflow"), true);
  if (kind === "custom") {
    property(body, context, {
      key: "name", control: (cell, commit) => textControl(cell, {
        value: node.name, placeholder: t("wf.details.eventNamePlaceholder"), onCommit: commit,
      }),
    });
  }
  hint(body, eventKinds[kind].help);
  if (automatic) hint(body, t("wf.event.automaticRisk"));
  if (node.legacyStart) {
    actionRow(body, context, {
      key: "migrate", label: t("wf.details.migration"), button: t("wf.event.migrate"),
      onClick: () => {
        void context.commit({ type: "event", event: "manual" }, t("wf.event.migrated")).catch(() => undefined);
      },
    });
  }

  const data = detailSection(parent, { key: sectionKey(context, "data"), title: t("wf.details.section.data"), memory: context.memory });
  specArray(data.body, context, "inputs", { title: "wf.details.inputs", help: "wf.details.inputsHelp", extra: true });
  specArray(data.body, context, "vars", { title: "wf.details.variables", extra: false });
  property(data.body, context, {
    key: "value", label: t("wf.details.initialValue"), tall: true,
    control: (cell, commit) => codeControl(cell, {
      value: asText(node.value), placeholder: t("wf.event.valuePlaceholder"), rows: 2, onCommit: commit,
    }),
    toYaml: (text) => text.trim() ? context.parseYaml(text) : undefined,
  });
}
