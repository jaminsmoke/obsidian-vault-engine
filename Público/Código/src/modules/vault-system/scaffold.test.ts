import { describe, expect, test } from "bun:test";
import { PROJECT_VAULT_PROTOCOL_NAME, SUBVAULT_PROTOCOL_NAME } from "./paths";
import { planEmptyProjectVault } from "./scaffold-plan";

describe("planEmptyProjectVault", () => {
  test("creates six typed folders and seven protocol files", () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    expect(plan.folders).toHaveLength(6);
    expect(plan.files).toHaveLength(7);
    expect(plan.files.some((file) => file.path === PROJECT_VAULT_PROTOCOL_NAME)).toBe(true);
    expect(
      plan.files.filter((file) => file.path.endsWith(`/${SUBVAULT_PROTOCOL_NAME}`)),
    ).toHaveLength(6);
  });
});
