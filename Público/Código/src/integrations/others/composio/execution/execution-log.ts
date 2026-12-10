import { t } from "../../../../core/i18n";

export type ExecutionOrigin = "panel" | "block" | "inline" | "workflow";

/** Origen de la ejecución: herramienta de Composio o nodo local del workflow. */
export type ExecutionKind = "composio" | "dataview" | "templater";

export type ExecutionStatus = "ok" | "error";

export type ExecutionLogEntry = {
  at: number;
  tool: string;
  /** Alias visible; nunca el id crudo de la cuenta. */
  accountAlias: string;
  origin: ExecutionOrigin;
  kind: ExecutionKind;
  status: ExecutionStatus;
  /** Solo para la UI; no se incluye al copiar. */
  notePath?: string;
};

export type ExecutionLogRecord = {
  tool: string;
  accountAlias?: string;
  origin: ExecutionOrigin;
  kind?: ExecutionKind;
  status?: ExecutionStatus;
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
      kind: input.kind ?? "composio",
      status: input.status ?? "ok",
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

  /** Texto para portapapeles: tipo, tool, cuenta, origen y estado; sin rutas ni args. */
  toCopyText(): string {
    const lines = this.list().map((entry) => {
      const when = new Date(entry.at).toISOString();
      const account = entry.kind === "composio"
        ? entry.accountAlias || t("execLog.noAccount")
        : t("execLog.local");
      return [
        when,
        kindLabel(entry.kind),
        entry.tool,
        account,
        originLabel(entry.origin),
        statusLabel(entry.status),
      ].join("\t");
    });
    return lines.join("\n");
  }
}

export function kindLabel(kind: ExecutionKind): string {
  switch (kind) {
    case "composio":
      return "composio";
    case "dataview":
      return "dataview";
    case "templater":
      return "templater";
    default: {
      const _exhaustive: never = kind;
      return _exhaustive;
    }
  }
}

export function statusLabel(status: ExecutionStatus): string {
  switch (status) {
    case "ok":
      return "ok";
    case "error":
      return "error";
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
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
