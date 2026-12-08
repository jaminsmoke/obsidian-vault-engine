import type { ComposioConnectedAccount } from "../api/composio";

export type UserIdGroup = {
  userId: string;
  accountCount: number;
  /** Nombres visibles; el UI los oculta hasta «Mostrar». */
  displayNames: string[];
};

/** Agrupa cuentas por `user_id` (ignora vacíos y deshabilitadas). */
export function groupUserIds(accounts: ComposioConnectedAccount[]): UserIdGroup[] {
  const map = new Map<string, { count: number; names: Set<string> }>();
  for (const account of accounts) {
    if (account.is_disabled) continue;
    const userId = account.user_id?.trim();
    if (!userId) continue;
    let entry = map.get(userId);
    if (!entry) {
      entry = { count: 0, names: new Set() };
      map.set(userId, entry);
    }
    entry.count += 1;
    const name =
      account.data?.displayName?.trim() ||
      account.state?.val?.displayName?.trim() ||
      account.alias?.trim() ||
      "";
    if (name) entry.names.add(name);
  }
  return [...map.entries()]
    .map(([userId, entry]) => ({
      userId,
      accountCount: entry.count,
      displayNames: [...entry.names].sort((a, b) => a.localeCompare(b)),
    }))
    .sort((a, b) => a.userId.localeCompare(b.userId));
}
