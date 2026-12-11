import type { Weekday } from "../../types";

/** Días en el orden de `Date.getDay()` (0 = domingo). */
export const weekdayList: readonly Weekday[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
/** Orden de lectura (lunes primero) para panel Details y documentación. */
export const weekdayDisplayOrder: readonly Weekday[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

export const DEBOUNCE_DEFAULT_MS = 3_000;
export const DEBOUNCE_MIN_MS = 1_000;
export const DEBOUNCE_MAX_MS = 10 * 60_000;
export const INTERVAL_DEFAULT_MS = 15 * 60_000;
export const INTERVAL_MIN_MS = 60_000;
export const INTERVAL_MAX_MS = 24 * 60 * 60_000;

const units = { ms: 1, s: 1_000, m: 60_000, h: 3_600_000 } as const;
type Unit = keyof typeof units;

/**
 * Duración en ms. Acepta número (en `bareUnit`) o texto `500ms`, `3s`,
 * `15m`, `2h`. Devuelve undefined si no se entiende.
 */
export function parseDuration(value: unknown, bareUnit: Unit): number | undefined {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0 ? Math.round(value * units[bareUnit]) : undefined;
  }
  if (typeof value !== "string") return undefined;
  const match = /^\s*(\d+(?:\.\d+)?)\s*(ms|s|m|h)?\s*$/i.exec(value);
  if (!match) return undefined;
  const amount = Number(match[1]);
  const unit = (match[2]?.toLowerCase() ?? bareUnit) as Unit;
  const ms = Math.round(amount * units[unit]);
  return ms > 0 ? ms : undefined;
}

/** Texto corto y exacto para escribir en el YAML: `3s`, `15m`, `2h`, `1500ms`. */
export function formatDuration(ms: number): string {
  if (ms % units.h === 0) return `${ms / units.h}h`;
  if (ms % units.m === 0) return `${ms / units.m}m`;
  if (ms % units.s === 0) return `${ms / units.s}s`;
  return `${ms}ms`;
}

/** Normaliza `H:MM`/`HH:MM` (24 h) a `HH:MM`; undefined si no es válida. */
export function parseClockTime(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const match = /^\s*(\d{1,2}):(\d{2})\s*$/.exec(value);
  if (!match) return undefined;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return undefined;
  return `${String(hours).padStart(2, "0")}:${match[2]}`;
}

/** Lista de días válida (sin repetidos, de lunes a domingo); undefined si falta; null si es inválida. */
export function parseWeekdays(value: unknown): Weekday[] | undefined | null {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || !value.length) return null;
  const days: Weekday[] = [];
  for (const raw of value) {
    const day = typeof raw === "string" ? raw.trim().toLowerCase() : "";
    if (!weekdayList.includes(day as Weekday)) return null;
    if (!days.includes(day as Weekday)) days.push(day as Weekday);
  }
  return weekdayDisplayOrder.filter((day) => days.includes(day));
}

/** `HH:MM` local y día de la semana de una fecha. */
export function localMinute(now: Date): { time: string; day: Weekday; date: string } {
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    time: `${pad(now.getHours())}:${pad(now.getMinutes())}`,
    day: weekdayList[now.getDay()],
    date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
  };
}
