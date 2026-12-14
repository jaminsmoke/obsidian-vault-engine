/**
 * Lógica pura del panel Details (P248): memoria de secciones plegadas,
 * comparación con el valor por defecto y búsqueda de propiedades.
 */

/** Estado plegado de cada sección por clave (`familia:sección`) durante la sesión. */
export class SectionMemory {
  private readonly open = new Map<string, boolean>();

  isOpen(key: string, fallback = true): boolean {
    return this.open.get(key) ?? fallback;
  }

  remember(key: string, open: boolean): void {
    this.open.set(key, open);
  }
}

export const sectionMemory = new SectionMemory();

function stable(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([, item]) => item !== undefined)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, item]) => [key, stable(item)]),
    );
  }
  return value;
}

/** Igualdad estructural (orden de claves y claves `undefined` no cuentan). */
export function sameValue(a: unknown, b: unknown): boolean {
  return JSON.stringify(stable(a)) === JSON.stringify(stable(b));
}

/** Vacío a efectos de «sin valor»: `undefined`, `null`, texto vacío, lista u objeto vacíos. */
export function isEmptyValue(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(stable(value) as object).length === 0;
  return false;
}

/**
 * ¿Muestra la fila el botón `↩`? Con valor por defecto, si el valor actual es
 * distinto; sin él, si el campo tiene algo que borrar. Un campo ausente nunca.
 */
export function differsFromDefault(value: unknown, fallback: unknown): boolean {
  if (value === undefined) return false;
  if (fallback === undefined) return !isEmptyValue(value) && value !== false;
  return !sameValue(value, fallback);
}

/** Minúsculas y sin tildes, para buscar «configuración» con «configuracion». */
export function normalizeSearch(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

/** Todas las palabras de la búsqueda aparecen en alguno de los textos. */
export function matchesFilter(query: string, ...texts: Array<string | undefined>): boolean {
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const haystack = normalizeSearch(texts.filter(Boolean).join(" "));
  return words.every((word) => haystack.includes(word));
}
