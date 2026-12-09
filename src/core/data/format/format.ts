import { t } from "../../i18n";
import { asText } from "../paths/path";

export type ScalarOptions = {
  format?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  locale?: string;
  /** Solo para pruebas: instante de referencia del formato relativo. */
  now?: number;
};

/** Formatea un valor escalar según el `format` de un frame. */
export function formatScalar(value: unknown, options: ScalarOptions = {}): string {
  const prefix = options.prefix ?? "";
  const suffix = options.suffix ?? "";
  const locale = options.locale ?? "es-ES";
  const text = asText(value);
  const display = `${prefix}${text}${suffix}`;
  const format = options.format ?? "text";

  if (format === "number") {
    const number = Number(value);
    if (Number.isNaN(number)) return display;
    const formatted = new Intl.NumberFormat(locale, {
      maximumFractionDigits: options.decimals ?? 2,
    }).format(number);
    return `${prefix}${formatted}${suffix}`;
  }
  if (format === "date") {
    const date = new Date(text);
    if (Number.isNaN(date.getTime())) return display;
    return `${prefix}${date.toLocaleDateString(locale)}${suffix}`;
  }
  if (format === "datetime") {
    const date = new Date(text);
    if (Number.isNaN(date.getTime())) return display;
    return `${prefix}${date.toLocaleString(locale)}${suffix}`;
  }
  if (format === "relative") {
    const date = new Date(text);
    if (Number.isNaN(date.getTime())) return display;
    const seconds = (date.getTime() - (options.now ?? Date.now())) / 1000;
    const abs = Math.abs(seconds);
    const units: [Intl.RelativeTimeFormatUnit, number][] = [
      ["year", 31557600],
      ["month", 2629800],
      ["week", 604800],
      ["day", 86400],
      ["hour", 3600],
      ["minute", 60],
      ["second", 1],
    ];
    const [unit, size] =
      units.find(([, amount]) => abs >= amount) ??
      (["second", 1] as [Intl.RelativeTimeFormatUnit, number]);
    const relative = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    return `${prefix}${relative.format(Math.round(seconds / size), unit)}${suffix}`;
  }
  if (format === "boolean") {
    return `${prefix}${value ? t("block.yes") : t("block.no")}${suffix}`;
  }
  if (format === "short") {
    return text.slice(0, 7);
  }
  if (format === "line") {
    return text.split("\n")[0];
  }
  return display;
}
