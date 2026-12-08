import { describe, expect, test } from "bun:test";
import {
  executionPolicy,
  isToolkitAllowed,
  policyFingerprint,
} from "../src/lib/execution-policy";

describe("executionPolicy", () => {
  test("sin toolkits y con escritura desactivada solo bloquea las pistas de escritura", () => {
    expect(executionPolicy({ toolkits: "", allowWriteActions: false })).toEqual({
      tags: { disable: ["createHint", "updateHint", "destructiveHint"] },
    });
  });

  test("con toolkits limpia, deduplica y limita la sesión", () => {
    expect(
      executionPolicy({ toolkits: " GitHub, gmail ,github,, ", allowWriteActions: true }),
    ).toEqual({ toolkits: { enable: ["github", "gmail"] } });
  });

  test("con escritura activa no bloquea pistas", () => {
    const policy = executionPolicy({ toolkits: "github", allowWriteActions: true });
    expect(policy.tags).toBeUndefined();
    expect(policy.toolkits).toEqual({ enable: ["github"] });
  });

  test("la huella cambia al cambiar la política", () => {
    const read = executionPolicy({ toolkits: "github", allowWriteActions: false });
    const write = executionPolicy({ toolkits: "github", allowWriteActions: true });
    expect(policyFingerprint(read)).not.toBe(policyFingerprint(write));
    expect(policyFingerprint(read)).toBe(policyFingerprint({ ...read }));
  });
});

describe("isToolkitAllowed", () => {
  test("sin lista permite cualquier tool", () => {
    expect(isToolkitAllowed("SLACK_SEND_MESSAGE", [])).toBe(true);
  });

  test("acepta prefijos del toolkit permitido", () => {
    expect(isToolkitAllowed("GITHUB_GET_THE_AUTHENTICATED_USER", ["github"])).toBe(true);
    expect(isToolkitAllowed("GMAIL_GET_PROFILE", ["github", "gmail"])).toBe(true);
    expect(isToolkitAllowed("GOOGLEDRIVE_LIST_FILES", ["google-drive"])).toBe(true);
  });

  test("rechaza otra app y prefijos parecidos", () => {
    expect(isToolkitAllowed("SLACK_SEND_MESSAGE", ["github"])).toBe(false);
    expect(isToolkitAllowed("GITHUBBER_ACTION", ["github"])).toBe(false);
  });
});
