import { ComposioError } from "../api/composio";

export function errorMessage(error: unknown): string {
  if (error instanceof ComposioError || error instanceof Error) return error.message;
  return String(error);
}
