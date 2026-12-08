import { describe, expect, test } from "bun:test";
import type { ComposioConnectedAccount } from "../src/api/composio";
import { groupAccountsByUser, groupUserIds } from "../src/lib/user-ids";

function account(
  partial: Partial<ComposioConnectedAccount> & { id: string },
): ComposioConnectedAccount {
  return partial;
}

describe("groupUserIds", () => {
  test("agrupa por user_id y cuenta cuentas", () => {
    const groups = groupUserIds([
      account({ id: "1", user_id: "alice", data: { displayName: "Alice" } }),
      account({ id: "2", user_id: "alice", data: { displayName: "Alice" } }),
      account({ id: "3", user_id: "bob", data: { displayName: "Bob" } }),
    ]);
    expect(groups).toEqual([
      { userId: "alice", accountCount: 2, displayNames: ["Alice"] },
      { userId: "bob", accountCount: 1, displayNames: ["Bob"] },
    ]);
  });

  test("ignora deshabilitadas y user_id vacío", () => {
    const groups = groupUserIds([
      account({ id: "1", user_id: "alice", is_disabled: true }),
      account({ id: "2", user_id: "  " }),
      account({ id: "3", user_id: "carol" }),
    ]);
    expect(groups).toEqual([{ userId: "carol", accountCount: 1, displayNames: [] }]);
  });

  test("deduplica nombres y acepta alias", () => {
    const groups = groupUserIds([
      account({
        id: "1",
        user_id: "dave",
        data: { displayName: "Dave" },
        alias: "D",
      }),
      account({
        id: "2",
        user_id: "dave",
        state: { val: { displayName: "David" } },
      }),
      account({ id: "3", user_id: "dave", alias: "D" }),
    ]);
    expect(groups).toEqual([
      { userId: "dave", accountCount: 3, displayNames: ["D", "Dave", "David"] },
    ]);
  });
});

describe("groupAccountsByUser", () => {
  test("agrupa con detalle de app, alias y estado", () => {
    const groups = groupAccountsByUser([
      account({
        id: "a1",
        user_id: "alice",
        status: "ACTIVE",
        toolkit: { slug: "gmail" },
        alias: "work",
        data: { displayName: "Alice" },
      }),
      account({
        id: "a2",
        user_id: "alice",
        status: "ACTIVE",
        toolkit: { slug: "github" },
      }),
      account({
        id: "b1",
        user_id: "bob",
        status: "EXPIRED",
        toolkit: { slug: "slack" },
      }),
    ]);
    expect(groups).toEqual([
      {
        userId: "alice",
        accounts: [
          {
            id: "a2",
            toolkit: "github",
            alias: "",
            status: "ACTIVE",
            userId: "alice",
            displayName: "",
          },
          {
            id: "a1",
            toolkit: "gmail",
            alias: "work",
            status: "ACTIVE",
            userId: "alice",
            displayName: "Alice",
          },
        ],
      },
      {
        userId: "bob",
        accounts: [
          {
            id: "b1",
            toolkit: "slack",
            alias: "",
            status: "EXPIRED",
            userId: "bob",
            displayName: "",
          },
        ],
      },
    ]);
  });

  test("ignora deshabilitadas y user_id vacío", () => {
    expect(
      groupAccountsByUser([
        account({ id: "1", user_id: "alice", is_disabled: true, toolkit: { slug: "gmail" } }),
        account({ id: "2", user_id: "  ", toolkit: { slug: "github" } }),
      ]),
    ).toEqual([]);
  });
});
