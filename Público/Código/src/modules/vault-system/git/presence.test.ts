import { describe, expect, test } from "bun:test";
import { detectGitPresence, detectGitPresenceAsync } from "./presence";

describe("detectGitPresence", () => {
  test("none without .git", () => {
    expect(detectGitPresence(() => false)).toBe("none");
  });

  test("local with .git and no remote", () => {
    expect(
      detectGitPresence(
        (path) => path === ".git",
        (path) => (path === ".git/config" ? "[core]\n\trepositoryformatversion = 0\n" : undefined),
      ),
    ).toBe("local");
  });

  test("remote when config has remote section", () => {
    expect(
      detectGitPresence(
        (path) => path === ".git" || path === ".git/config",
        (path) =>
          path === ".git/config"
            ? '[remote "origin"]\n\turl = https://github.com/acme/demo.git\n'
            : undefined,
      ),
    ).toBe("remote");
  });
});

describe("detectGitPresenceAsync", () => {
  test("none without .git", async () => {
    expect(await detectGitPresenceAsync(async () => false)).toBe("none");
  });

  test("local with .git and no remote", async () => {
    expect(
      await detectGitPresenceAsync(
        async (path) => path === ".git",
        async (path) =>
          path === ".git/config" ? "[core]\n\trepositoryformatversion = 0\n" : undefined,
      ),
    ).toBe("local");
  });

  test("remote when config has remote section", async () => {
    expect(
      await detectGitPresenceAsync(
        async (path) => path === ".git" || path === ".git/config",
        async (path) =>
          path === ".git/config"
            ? '[remote "origin"]\n\turl = https://github.com/acme/demo.git\n'
            : undefined,
      ),
    ).toBe("remote");
  });
});
