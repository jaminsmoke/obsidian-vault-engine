import { t } from "../../../../core/i18n";

export type ExecutionOrigin = "panel" | "block" | "inline" | "workflow";

export type ExecutionLogEntry = {
  at: number;
  tool: string;
  /** Alias visible; nunca el id crudo de la cuenta. */
  accountAlias: string;
  origin: ExecutionOrigin;
  /** Solo para la UI; no se incluye al copiar. */
  notePath?: string;
};

export type ExecutionLogRecord = {
  tool: string;
  accountAlias?: string;
  origin: ExecutionOrigin;
  notePath?: string;
  at?: number;
};

const DEFAULT_LIMIT = 200;

/** Buffer circular en memoria de ejecuciones de tools (sin args ni resultados). */
export class ExecutionLog {
  private entries: ExecutionLogEntry[] = [];

  constructor(private readonly limit = DEFAULT_LIMIT) {}

  record(input: ExecutionLogRecord): void {
    const entry: ExecutionLogEntry = {
      at: input.at ?? Date.now(),
      tool: input.tool,
      accountAlias: (input.accountAlias ?? "").trim(),
      origin: input.origin,
    };
    const note = input.notePath?.trim();
    if (note) entry.notePath = note;
    this.entries.push(entry);
    if (this.entries.length > this.limit) {
      this.entries.splice(0, this.entries.length - this.limit);
    }
  }

  /** Más recientes primero. */
  list(): ExecutionLogEntry[] {
    return this.entries.slice().reverse();
  }

  size(): number {
    return this.entries.length;
  }

  clear(): void {
    this.entries = [];
  }

  /** Texto para portapapeles: tool, cuenta y origen; sin rutas ni args. */
  toCopyText(): string {
    const lines = this.list().map((entry) => {
      const when = new Date(entry.at).toISOString();
      const account = entry.accountAlias || t("execLog.noAccount");
      return `${when}\t${entry.tool}\t${account}\t${originLabel(entry.origin)}`;
    });
    return lines.join("\n");
  }
}

export function originLabel(origin: ExecutionOrigin): string {
  switch (origin) {
    case "panel":
      return t("execLog.originPanel");
    case "block":
      return t("execLog.originBlock");
    case "inline":
      return t("execLog.originInline");
    case "workflow":
      return t("execLog.originWorkflow");
    default: {
      const _exhaustive: never = origin;
      return _exhaustive;
    }
  }
}
