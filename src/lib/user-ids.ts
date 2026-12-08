import type { ComposioConnectedAccount } from "../api/composio";

export type UserIdGroup = {
  userId: string;
  accountCount: number;
  /** Nombres visibles; el UI los oculta hasta «Mostrar». */
  displayNames: string[];
};

/** Resumen de cuenta para Ajustes (el displayName se oculta en UI hasta «Mostrar»). */
export type AccountSummary = {
  id: string;
  toolkit: string;
  alias: string;
  status: string;
  userId: string;
  displayName: string;
};

export type AccountsByUser = {
  userId: string;
  accounts: AccountSummary[];
};

function accountDisplayName(account: ComposioConnectedAccount): string {
  return (
    account.data?.displayName?.trim() ||
    account.state?.val?.displayName?.trim() ||
    account.data?.email?.trim() ||
    ""
  );
}

/** Agrupa cuentas por `user_id` (ignora vacíos y deshabilitadas). */
export function groupUserIds(accounts: ComposioConnectedAccount[]): UserIdGroup[] {
  return groupAccountsByUser(accounts).map((group) => ({
    userId: group.userId,
    accountCount: group.accounts.length,
    displayNames: [
      ...new Set(
        group.accounts
          .map((account) => account.displayName || account.alias)
          .filter(Boolean),
      ),
    ].sort((a, b) => a.localeCompare(b)),
  }));
}

/** Agrupa cuentas por `user_id` con detalle por cuenta (ignora vacíos y deshabilitadas). */
export function groupAccountsByUser(
  accounts: ComposioConnectedAccount[],
): AccountsByUser[] {
  const map = new Map<string, AccountSummary[]>();
  for (const account of accounts) {
    if (account.is_disabled) continue;
    const userId = account.user_id?.trim();
    if (!userId) continue;
    let list = map.get(userId);
    if (!list) {
      list = [];
      map.set(userId, list);
    }
    list.push({
      id: account.id,
      toolkit: account.toolkit?.slug?.trim() || account.toolkit?.name?.trim() || "—",
      alias: account.alias?.trim() || "",
      status: account.status?.trim() || (account.is_disabled ? "DISABLED" : "UNKNOWN"),
      userId,
      displayName: accountDisplayName(account),
    });
  }
  return [...map.entries()]
    .map(([userId, list]) => ({
      userId,
      accounts: list.sort((a, b) => {
        const byToolkit = a.toolkit.localeCompare(b.toolkit);
        if (byToolkit !== 0) return byToolkit;
        return a.id.localeCompare(b.id);
      }),
    }))
    .sort((a, b) => a.userId.localeCompare(b.userId));
}
