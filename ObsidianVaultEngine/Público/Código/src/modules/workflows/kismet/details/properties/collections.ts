import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { detailArray, indexLabel, type DetailArray } from "../ui/array";
import { textControl } from "../ui/controls";
import type { PropertyContext } from "./context";

type Entry = { key: string; text: string };

function parses(text: string): boolean {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Valor de un mapa → texto de una celda. Los textos van tal cual salvo que
 * parezcan otro tipo (`"12"`, `"true"`): entonces van entre comillas para no
 * cambiar de tipo al guardar. Números, booleanos y objetos, en JSON.
 */
export function scalarText(value: unknown): string {
  if (typeof value === "string") return parses(value) ? JSON.stringify(value) : value;
  if (value === undefined) return "";
  return JSON.stringify(value);
}

/** Texto de una celda → valor: JSON si lo es (`12`, `true`, `[1]`, `"12"`), si no, texto. */
export function scalarValue(text: string): unknown {
  const trimmed = text.trim();
  if (!trimmed) return "";
  return parses(trimmed) ? JSON.parse(trimmed) as unknown : trimmed;
}

export type MapArrayOptions = {
  key: string;
  title: string;
  help?: string;
  value: Readonly<Record<string, unknown>> | undefined;
  /** Valores siempre texto (rutas de `base`). */
  plain?: boolean;
  /** Guarda el mapa (vacío = `{}`); lanza con el mensaje para la cabecera. */
  save: (value: Record<string, unknown>) => Promise<void>;
};

/**
 * Mapa clave → valor como array tipo Unreal (P254): cada elemento es un
 * subbloque `Clave | …` y `Valor | …` dentro de la rejilla (`args`, `with`,
 * `base`).
 */
export function mapArray(parent: HTMLElement, context: PropertyContext, options: MapArrayOptions): DetailArray<Entry> {
  const entries = Object.entries(options.value ?? {}).map(([key, value]) => ({
    key, text: options.plain && typeof value === "string" ? value : scalarText(value),
  }));
  const list = detailArray<Entry>(parent, {
    key: options.key, title: options.title, help: options.help, memory: context.memory, items: entries,
    create: () => ({ key: "", text: "" }),
    indexLabel: (entry, index) => entry.key.trim() || indexLabel(index),
    render: (item, entry, _index, changed) => {
      const key = textControl(item.field(t("wf.details.mapKey"), "key"), {
        value: entry.key, placeholder: t("wf.details.mapKeyPlaceholder"), onCommit: changed,
      });
      const value = textControl(item.field(t("wf.field.value"), "value"), {
        value: entry.text, placeholder: t("wf.details.valuePlaceholder"), onCommit: changed,
      });
      context.lockable.push(key, value);
      return () => ({ key: key.get(), text: value.get() });
    },
    onChange: (items) => {
      list.setError();
      const value: Record<string, unknown> = {};
      for (const entry of items) {
        const name = entry.key.trim();
        if (name) value[name] = options.plain ? entry.text.trim() : scalarValue(entry.text);
      }
      void options.save(value).catch((failure: unknown) => list.setError(errorMessage(failure)));
    },
  });
  return list;
}
