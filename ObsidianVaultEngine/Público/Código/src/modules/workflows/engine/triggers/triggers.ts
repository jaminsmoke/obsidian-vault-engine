import { localMinute } from "../../kismet/nodes/families/event/schedule";
import type { WorkflowEntry } from "../../registry/entries";

type Timers = {
  set: (callback: () => void, ms: number) => number;
  clear: (handle: number) => void;
};

/**
 * Debounce por clave para `file-modify` (P244): cada edición reinicia la
 * espera y solo la última dispara. `clear()` cancela todo (unload).
 */
export class Debouncer {
  private readonly pending = new Map<string, number>();

  constructor(private readonly timers: Timers) {}

  touch(key: string, ms: number, fire: () => void): void {
    const previous = this.pending.get(key);
    if (previous !== undefined) this.timers.clear(previous);
    const handle = this.timers.set(() => {
      this.pending.delete(key);
      fire();
    }, ms);
    this.pending.set(key, handle);
  }

  get size(): number {
    return this.pending.size;
  }

  clear(): void {
    for (const handle of this.pending.values()) this.timers.clear(handle);
    this.pending.clear();
  }
}

/** Cada cuánto revisa el reloj los eventos `interval` y `schedule`. */
export const TRIGGER_TICK_MS = 20_000;

const entryKey = (entry: WorkflowEntry) => `${entry.path}#${entry.event}`;

/**
 * Estado de los disparos por tiempo (P244). `due` recibe la lista vigente
 * del registro en cada tick, así que reindexar workflows añade, cambia o
 * quita eventos sin timers sueltos: el estado de los que ya no están se poda.
 * - `interval`: primer disparo un periodo después de verlo por primera vez
 *   (o de cambiar su periodo); luego cada `every`.
 * - `schedule`: una vez en el minuto `time` de los días elegidos; el mismo
 *   minuto no se repite aunque el tick pase dos veces. Sin recuperación de
 *   disparos perdidos con Obsidian cerrado o suspendido.
 */
export class TimedTriggers {
  private readonly intervals = new Map<string, { every: number; next: number }>();
  private readonly fired = new Map<string, string>();

  due(intervals: readonly WorkflowEntry[], schedules: readonly WorkflowEntry[], now: Date): WorkflowEntry[] {
    const result: WorkflowEntry[] = [];
    const at = now.getTime();
    const seen = new Set<string>();
    for (const entry of intervals) {
      if (!entry.every) continue;
      const key = entryKey(entry);
      seen.add(key);
      const state = this.intervals.get(key);
      if (!state || state.every !== entry.every) {
        this.intervals.set(key, { every: entry.every, next: at + entry.every });
        continue;
      }
      if (at >= state.next) {
        result.push(entry);
        // Sin ráfagas tras una suspensión: el siguiente cuenta desde ahora.
        state.next = at + entry.every;
      }
    }
    for (const key of this.intervals.keys()) if (!seen.has(key)) this.intervals.delete(key);

    const minute = localMinute(now);
    const scheduled = new Set<string>();
    for (const entry of schedules) {
      if (!entry.time) continue;
      const key = entryKey(entry);
      scheduled.add(key);
      if (entry.time !== minute.time) continue;
      if (entry.days && !entry.days.includes(minute.day)) continue;
      const stamp = `${minute.date}T${minute.time}`;
      if (this.fired.get(key) === stamp) continue;
      this.fired.set(key, stamp);
      result.push(entry);
    }
    for (const key of this.fired.keys()) if (!scheduled.has(key)) this.fired.delete(key);
    return result;
  }
}
