import { asText } from "../blocks/helpers";
import { t } from "../i18n";

export type KeyKind = "project";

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
export function checkKeyShape(value: string, kind: KeyKind = "project"): KeyShapeCheck {
  const raw = asText(value).trim();
  if (!raw) return { ok: false, motivo: t("keyShape.empty") };
  if (/\s/.test(raw)) {
    return { ok: false, motivo: t("keyShape.whitespace") };
  }
  if (raw.length < MIN_LENGTH) {
    return { ok: false, motivo: t("keyShape.tooShort") };
  }

  if (kind !== "project") {
    const _exhaustive: never = kind;
    return _exhaustive;
  }

  const lower = raw.toLowerCase();
  if (lower.startsWith("uak_")) {
    return {
      ok: true,
      aviso: t("keyShape.userKey"),
    };
  }
  if (!lower.startsWith("ak_")) {
    return { ok: true, aviso: t("keyShape.badPrefix") };
  }
  return { ok: true };
}
