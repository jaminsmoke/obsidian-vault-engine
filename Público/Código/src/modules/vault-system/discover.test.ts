import { describe, expect, test } from "bun:test";
import { discoverProjectVault } from "./discover";
import { planEmptyProjectVault } from "./scaffold/scaffold-plan";

describe("discoverProjectVault", () => {
  test("returns null without project-vault.json", () => {
    expect(
      discoverProjectVault({
        exists: () => false,
        readText: () => undefined,
      }),
    ).toBeNull();
  });

  test("loads scaffold plan and hides public without git", () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    const files = new Map(plan.files.map((file) => [file.path, file.content]));
    const folders = new Set(plan.folders);

    const snapshot = discoverProjectVault({
      exists: (path) => folders.has(path) || files.has(path),
      readText: (path) => files.get(path),
    });

    expect(snapshot).not.toBeNull();
    expect(snapshot!.git).toBe("none");
    expect(snapshot!.publication).toBe("hidden");
    expect(snapshot!.subvaults).toHaveLength(6);
    expect(snapshot!.visible.every((sub) => sub.protocol.zone === "private")).toBe(true);
    expect(snapshot!.visible).toHaveLength(3);
  });

  test("shows public when git is local", () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    const files = new Map(plan.files.map((file) => [file.path, file.content]));
    files.set(".git/config", "[core]\n\trepositoryformatversion = 0\n");

    const snapshot = discoverProjectVault({
      exists: (path) => path === ".git" || files.has(path),
      readText: (path) => files.get(path),
    });

    expect(snapshot!.git).toBe("local");
    expect(snapshot!.publication).toBe("local");
    expect(snapshot!.visible).toHaveLength(6);
  });
});
