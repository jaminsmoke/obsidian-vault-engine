import { asText, getByPath } from "../../../../core/data/paths/path";
import { executionPayload } from "./execution";

/** Valor que guarda un botón con `id`: el JSON completo o un campo concreto. */
export function actionResultValue(
  result: { data?: unknown },
  idPath?: string,
): string {
  const data = executionPayload(result);
  if (!idPath) return JSON.stringify(data, null, 2);
  const found = getByPath(data, idPath);
  return found === undefined ? "" : asText(found);
}
