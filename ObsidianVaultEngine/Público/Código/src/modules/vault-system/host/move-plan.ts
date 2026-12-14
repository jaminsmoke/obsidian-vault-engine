import { posix } from "../../../core/data/paths/posix";
import { PROJECT_VAULT_PROTOCOL_NAME } from "../model/paths";

/** Entradas de la raíz que no son proyecto y no se mueven nunca (P274). */
const KEPT_AT_ROOT = new Set([PROJECT_VAULT_PROTOCOL_NAME, ".git", ".gitignore"]);

/** Plan de mudanza a partir de los nombres de la raíz del vault. */
export type MovePlan = {
  moves: { from: string; to: string }[];
  skipped: string[];
};

/**
 * Calcula qué se mueve y qué se queda (P274). `.obsidian` y el protocolo se
 * quedan siempre en la raíz; la propia carpeta destino no se mueve.
 */
export function planProjectMove(names: readonly string[], root: string, configDir: string): MovePlan {
  const base = posix(root);
  const moves: MovePlan["moves"] = [];
  const skipped: string[] = [];
  for (const name of names) {
    const clean = posix(name);
    if (!clean) continue;
    if (clean === base || clean.startsWith(`${base}/`)) {
      skipped.push(clean);
      continue;
    }
    if (clean === posix(configDir) || KEPT_AT_ROOT.has(clean)) {
      skipped.push(clean);
      continue;
    }
    moves.push({ from: clean, to: `${base}/${clean}` });
  }
  return { moves, skipped };
}

/**
 * Ruta de proyecto dentro de un texto: la zona va seguida de `/` y no le
 * precede letra, dígito ni barra. Así `label: Público no es una ruta` no cambia.
 */
function pathStart(pattern: string): RegExp {
  return new RegExp(`(?<![\\w./-])(${pattern})(?=/)`, "g");
}

/**
 * Añade el prefijo `root` a las rutas de zona escritas en un `.workflow`
 * (P274): `Privado/Lógica/x` pasa a `Proyecto/Privado/Lógica/x`.
 */
/**
 * Quita el prefijo `root` de las rutas de un `.workflow` (P275, deshacer):
 * `Proyecto/Privado/Lógica/x` vuelve a `Privado/Lógica/x`.
 */
export function stripProjectRoot(text: string, root: string): string {
  const base = posix(root);
  if (!base) return text;
  return text.split(`${base}/`).join("");
}

export function rewriteProjectPaths(text: string, zones: readonly string[], root: string): string {
  let out = text;
  for (const zone of zones) {
    const name = posix(zone);
    if (!name || name.startsWith(`${posix(root)}/`)) continue;
    out = out.replace(pathStart(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `${posix(root)}/$1`);
  }
  return out;
}
