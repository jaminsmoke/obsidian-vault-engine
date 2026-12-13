import { describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../../core/i18n";
import type { VaultNode } from "../../../kismet/nodes/types";
import type { VaultBrowse } from "./model";
import { performVaultWrite } from "./write";

function memory(allowWrite: boolean) {
  const files = new Map<string, string>([
    ["Público/Lógica/nota.md", "---\ntitle: Hola\n---\nCuerpo\n"],
    ["Privado/Lógica/secreto.md", "privado\n"],
  ]);
  const calls: string[] = [];
  const view: VaultBrowse = {
    actorPath: "Público/Lógica/flujo.workflow",
    publicAccess: "deny",
    zones: { private: "Privado", public: "Público" },
    subvaults: ["Público/Lógica", "Público/Documental", "Privado/Lógica"],
    allowWrite,
    entries: [...files.keys()].map((path) => ({ path, kind: "file" as const })),
    read: (path) => Promise.resolve(files.get(path) ?? ""),
    parseYaml: (source) => Bun.YAML.parse(source),
    stringifyYaml: (value) => {
      const record = value as Record<string, unknown>;
      return Object.entries(record).map(([key, item]) => `${key}: ${typeof item === "string" ? item : JSON.stringify(item)}`).join("\n");
    },
    mutate: {
      create: (path, content) => {
        calls.push(`create ${path}`);
        files.set(path, content);
        return Promise.resolve();
      },
      modify: (path, content) => {
        calls.push(`modify ${path}`);
        files.set(path, content);
        return Promise.resolve();
      },
      rename: (path, to) => {
        calls.push(`rename ${path} ${to}`);
        const text = files.get(path);
        files.delete(path);
        if (text !== undefined) files.set(to, text);
        return Promise.resolve();
      },
      trash: (path) => {
        calls.push(`trash ${path}`);
        files.delete(path);
        return Promise.resolve();
      },
    },
  };
  const refresh = () => {
    view.entries = [...files.keys()].map((path) => ({ path, kind: "file" as const }));
  };
  return { view, files, calls, refresh };
}

const node = (op: VaultNode["op"], extra: Partial<VaultNode> = {}): VaultNode => ({ type: "vault", id: op, op, ...extra });

async function failure(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
  throw new Error("se esperaba un error");
}

describe("escritura del Vault (P265)", () => {
  test("crea, sustituye, añade, mueve y fija frontmatter dentro del sandbox", async () => {
    const box = memory(true);
    const created = await performVaultWrite(node("create-file"), {
      folder: "Público/Lógica", name: "nueva.md", content: "hola",
    }, box.view);
    expect(created.file).toBe("Público/Lógica/nueva.md");
    box.refresh();
    await performVaultWrite(node("set-file"), { file: "Público/Lógica/nueva.md", content: "reescrito" }, box.view);
    await performVaultWrite(node("append-file"), { file: "Público/Lógica/nueva.md", content: "!" }, box.view);
    expect(box.files.get("Público/Lógica/nueva.md")).toBe("reescrito!");
    await performVaultWrite(node("set-frontmatter"), { file: "Público/Lógica/nota.md", key: "count", value: 2 }, box.view);
    expect(box.files.get("Público/Lógica/nota.md")).toContain("count: 2");
    expect(box.files.get("Público/Lógica/nota.md")).toContain("Cuerpo");
    const moved = await performVaultWrite(node("move-file"), {
      file: "Público/Lógica/nueva.md", folder: "Público/Documental",
    }, box.view);
    expect(moved.file).toBe("Público/Documental/nueva.md");
    expect(await failure(performVaultWrite(node("create-file"), {
      folder: "Público/Lógica", name: "nota.md", content: "x",
    }, box.view))).toMatch(/ya existe|already exists/);
  });

  test("el permiso propio manda y el sandbox rechaza lo de fuera", async () => {
    setLocaleOverride("es");
    const denied = memory(false);
    const allowed = memory(true);
    try {
      expect(await failure(performVaultWrite(node("set-file"), {
        file: "Público/Lógica/nota.md", content: "x",
      }, denied.view))).toMatch(/desactivados/);
      expect(denied.calls).toEqual([]);
      expect(await failure(performVaultWrite(node("set-file"), {
        file: "../secreto.md", content: "x",
      }, allowed.view))).toMatch(/fuera del proyecto/);
      expect(await failure(performVaultWrite(node("set-file"), {
        file: "/etc/passwd", content: "x",
      }, allowed.view))).toMatch(/fuera del proyecto/);
      expect(await failure(performVaultWrite(node("create-file"), {
        folder: "Público/Lógica", name: `.${"obsidian"}`, content: "x",
      }, allowed.view))).toMatch(/configuración|configuration/);
      expect(await failure(performVaultWrite(node("set-file"), {
        file: "Privado/Lógica/secreto.md", content: "x",
      }, allowed.view))).toMatch(/no puede ver/);
      expect(allowed.calls).toEqual([]);
      const withoutYaml = { ...allowed.view, parseYaml: undefined };
      await performVaultWrite(node("append-file"), { file: "Público/Lógica/nota.md", content: "+" }, withoutYaml);
      expect(allowed.files.get("Público/Lógica/nota.md")).toContain("+");
    } finally {
      setLocaleOverride(null);
    }
  });

  test("un evento automático escribe si el permiso está activo, y Delete confirma", async () => {
    setLocaleOverride("en");
    const box = memory(true);
    try {
      await performVaultWrite(node("append-file"), { file: "Público/Lógica/nota.md", content: " auto" }, box.view);
      expect(box.files.get("Público/Lógica/nota.md")).toContain(" auto");
      expect(await failure(performVaultWrite(node("delete-file"), { file: "Público/Lógica/nota.md" }, box.view)))
        .toMatch(/not deleted/);
      expect(box.files.has("Público/Lógica/nota.md")).toBe(true);
      box.view.confirm = () => Promise.resolve(false);
      expect(await failure(performVaultWrite(node("delete-file"), { file: "Público/Lógica/nota.md" }, box.view)))
        .toMatch(/cancelled/);
      expect(box.files.has("Público/Lógica/nota.md")).toBe(true);
      box.view.confirm = () => Promise.resolve(true);
      await performVaultWrite(node("delete-file"), { file: "Público/Lógica/nota.md" }, box.view);
      expect(box.calls).toContain("trash Público/Lógica/nota.md");
      box.files.set("Público/Lógica/otra.md", "z");
      box.refresh();
      await performVaultWrite(node("delete-file", { confirm: false }), { file: "Público/Lógica/otra.md" }, { ...box.view, confirm: undefined });
      expect(box.calls).toContain("trash Público/Lógica/otra.md");
    } finally {
      setLocaleOverride(null);
    }
  });
});
