/**
 * Resumen «X de Y» de Salud (P237): cuenta solo las comprobaciones aplicables
 * (las «no aplica» no suman ni restan).
 */
export function healthSummary(items: ReadonlyArray<{ ok: boolean | null }>): {
  ok: number;
  total: number;
} {
  const applicable = items.filter((item) => item.ok !== null);
  return { ok: applicable.filter((item) => item.ok === true).length, total: applicable.length };
}
