import { t } from "../../../../../../core/i18n";
import { string } from "../../fields";
import { workflowId } from "../../outputs";
import type { EventKind, EventNode } from "../../types";
import { parseInputs } from "./inputs";
import { isEventKind } from "./presentation";
import {
  DEBOUNCE_DEFAULT_MS, DEBOUNCE_MAX_MS, DEBOUNCE_MIN_MS, INTERVAL_MAX_MS, INTERVAL_MIN_MS,
  parseClockTime, parseDuration, parseWeekdays,
} from "./schedule";

/** Nodo `event` (y el `start` antiguo, que equivale a un evento manual). */
export function parseEventNode(
  data: Record<string, unknown>, id: string, label: string | undefined, legacyStart: boolean,
): EventNode {
  const kind = string(data.event) ?? (legacyStart ? "manual" : undefined);
  if (!kind) throw new Error(t("wfe.eventMissing", { id }));
  if (!isEventKind(kind)) {
    throw new Error(t("wfe.eventUnsupported", { id, event: kind }));
  }
  // `custom` y `command` se lanzan por nombre: mismo formato en los dos.
  const named = kind === "custom" || kind === "command";
  const name = string(data.name);
  if (named && (!name || !/^[a-z][a-z0-9._-]*$/.test(name) || name.length > 64)) {
    throw new Error(t("wfe.eventName", { id }));
  }
  const watchesNotes = kind === "file-open" || kind === "file-modify";
  const match = string(data.match);
  if (watchesNotes && !match) {
    throw new Error(t(kind === "file-open" ? "wfe.fileOpenMatch" : "wfe.fileModifyMatch", { id }));
  }
  return {
    id, label, type: "event", event: kind,
    legacyStart,
    value: data.value,
    workflow: workflowId(data.workflow),
    inputs: parseInputs(data.inputs, id),
    vars: parseInputs(data.vars, id),
    name: named ? name : undefined,
    match: watchesNotes ? match : undefined,
    ...parseEventTiming(kind, data, id),
  };
}

function parseEventTiming(
  kind: EventKind, data: Record<string, unknown>, id: string,
): Pick<EventNode, "debounce" | "every" | "time" | "days"> {
  if (kind === "file-modify") {
    if (data.debounce === undefined) return { debounce: DEBOUNCE_DEFAULT_MS };
    const debounce = parseDuration(data.debounce, "s");
    if (debounce === undefined || debounce < DEBOUNCE_MIN_MS || debounce > DEBOUNCE_MAX_MS) {
      throw new Error(t("wfe.debounceInvalid", { id }));
    }
    return { debounce };
  }
  if (kind === "interval") {
    const every = parseDuration(data.every, "m");
    if (every === undefined || every < INTERVAL_MIN_MS || every > INTERVAL_MAX_MS) {
      throw new Error(t("wfe.everyInvalid", { id }));
    }
    return { every };
  }
  if (kind === "schedule") {
    const time = parseClockTime(data.time);
    if (!time) throw new Error(t("wfe.timeInvalid", { id }));
    const days = parseWeekdays(data.days);
    if (days === null) throw new Error(t("wfe.daysInvalid", { id }));
    return { time, days };
  }
  return {};
}
