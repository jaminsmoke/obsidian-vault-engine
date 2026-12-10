/** Elección del mensaje del init según lo que realmente cambió (P178). */
export type InitOutcome = {
  /** La bóveda ya tenía protocolo antes de este intento. */
  already: boolean;
  /** Archivos creados por el scaffold. */
  created: number;
  /** El `.gitignore` ya estaba correcto. */
  ignoreUnchanged: boolean;
  /** Faltan piezas o falló algo. */
  incomplete: boolean;
};

export type InitMessageKey = "vs.init.already" | "vs.init.done" | "vs.init.incomplete";

export function initReportKey(outcome: InitOutcome): InitMessageKey {
  if (outcome.incomplete) return "vs.init.incomplete";
  if (outcome.already && outcome.created === 0 && outcome.ignoreUnchanged) {
    return "vs.init.already";
  }
  return "vs.init.done";
}
