import { describe, expect, test } from "bun:test";
import { detectGitPresence } from "./presence";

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
