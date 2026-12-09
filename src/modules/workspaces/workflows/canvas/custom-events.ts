import { t } from "../../../../core/i18n";
import type { WorkflowEntry } from "./locator";

/** Filtra y valida los eventos custom; lanza si un nombre está repetido. */
export function customEventEntries(entries: WorkflowEntry[]): WorkflowEntry[] {
  const custom = entries.filter((entry) => entry.kind === "custom" && entry.name);
  const seen = new Set<string>();
  for (const entry of custom) {
    const name = entry.name as string;
    if (seen.has(name)) throw new Error(t("wfe.customDuplicated", { name }));
    seen.add(name);
  }
  return custom.sort((a, b) => (a.name as string).localeCompare(b.name as string));
}
