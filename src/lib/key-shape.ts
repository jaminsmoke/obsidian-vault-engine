import { asText } from "../blocks/helpers";

export type KeyKind = "project" | "org";

export type KeyShapeCheck = {
  /** false impide guardar la clave. */
  ok: boolean;
  motivo?: string;
  /** Se puede guardar, pero conviene revisarlo. */
  aviso?: string;
};

/** Una clave real es mucho más larga; esto solo descarta algo truncado. */
const MIN_LENGTH = 8;

/**
 * Comprueba lo mínimo antes de guardar: sin vacío, sin espacios internos y con
 * un aviso si el prefijo no parece del tipo de clave pedido. No fija longitud.
 */
export function checkKeyShape(value: string, kind: KeyKind): KeyShapeCheck {
  const raw = asText(value).trim();
  if (!raw) return { ok: false, motivo: "La clave está vacía." };
  if (/\s/.test(raw)) {
    return { ok: false, motivo: "La clave no puede contener espacios ni saltos de línea." };
  }
  if (raw.length < MIN_LENGTH) {
    return { ok: false, motivo: "La clave parece incompleta: es demasiado corta." };
  }

  const lower = raw.toLowerCase();
  if (kind === "project") {
    if (lower.startsWith("uak_")) {
      return {
        ok: true,
        aviso: "Parece una user API key; el plugin necesita una Project API key (ak_…).",
      };
    }
    if (!lower.startsWith("ak_")) {
      return { ok: true, aviso: "El formato no empieza por ak_; se probará igualmente al guardarla." };
    }
    return { ok: true };
  }

  if (lower.startsWith("ak_") || lower.startsWith("uak_")) {
    return { ok: true, aviso: "Parece una clave de proyecto, no de organización." };
  }
  return { ok: true };
}
