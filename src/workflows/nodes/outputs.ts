import { isRecord } from "../../blocks/helpers";
import type { ReturnNode } from "./types";

export function workflowId(value: unknown): string | undefined {
  if (value === undefined) return;
  if (typeof value !== "string" || !/^[a-z][a-z0-9_-]*(?:\.[a-z][a-z0-9_-]*)*$/.test(value.trim())) {
    throw new Error("El identificador del workflow debe usar letras minúsculas, números, puntos o guiones.");
  }
  return value.trim();
}

export function parseReturn(data: Record<string, unknown>, id: string, label?: string): ReturnNode {
  const name = typeof data.name === "string" ? data.name.trim() : "";
  if (!/^[a-z][a-z0-9_-]*$/.test(name) || name.length > 64) {
    throw new Error(`La salida ${id} necesita un nombre válido.`);
  }
  let base: Record<string, string> | undefined;
  if (data.base !== undefined) {
    if (!isRecord(data.base) || !Object.keys(data.base).length) throw new Error(`Define las columnas de base en ${id}.`);
    const fields = Object.entries(data.base).map(([field, path]) => {
      if (!/^[a-z][a-z0-9_]*$/.test(field) || field.startsWith("composio_") || typeof path !== "string") {
        throw new Error(`Columna de Base no válida en ${id}.`);
      }
      return [field, path.trim()] as const;
    });
    base = Object.fromEntries(fields);
  }
  return { type: "return", id, label, name, base };
}
