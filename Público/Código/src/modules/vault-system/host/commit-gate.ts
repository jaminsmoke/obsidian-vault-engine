import type { App } from "obsidian";
import { t } from "../../../core/i18n";
import type { LintExec } from "./user-rule-evaluation";

import { COMMIT_GATE_SCRIPT } from "./commit-gate-script";

export { COMMIT_GATE_SCRIPT };

/** Script generado con el `configDir` real del vault inyectado (P219). */
export function commitGateScript(configDir = ""): string {
  const normalized = configDir.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  const safe = JSON.stringify(normalized).slice(1, -1);
  return COMMIT_GATE_SCRIPT.replace(/__VAULT_ENGINE_CONFIG_DIR__/g, () => safe);
}

export type CommitGateAdapter = {
  read: (path: string) => Promise<string>;
  write: (path: string, data: string) => Promise<void>;
  exists: (path: string) => Promise<boolean>;
  remove: (path: string) => Promise<void>;
  mkdir?: (path: string) => Promise<void>;
};

export type CommitGateResult =
  | { status: "installed" | "already" | "removed" | "not-installed" }
  | { status: "refused"; reason: "not-git" | "hooks-path" | "git-config"; detail?: string };

export const COMMIT_GATE_DIR = ".vault-engine";
export const COMMIT_GATE_SCRIPT_PATH = `${COMMIT_GATE_DIR}/commit-gate.mjs`;
export const COMMIT_GATE_HOOK_PATH = ".githooks/pre-commit";
export const COMMIT_GATE_INSTALL_PATH = `${COMMIT_GATE_DIR}/install.json`;

const MARK_START = "# vault-engine:commit-gate:start";
const MARK_END = "# vault-engine:commit-gate:end";

export function commitGateShimBlock(): string {
  return [
    MARK_START,
    '_gate_root="$(git rev-parse --show-toplevel 2>/dev/null)"',
    'if [ -n "$_gate_root" ] && [ -f "$_gate_root/.vault-engine/commit-gate.mjs" ]; then',
    '  if command -v node >/dev/null 2>&1; then',
    '    node "$_gate_root/.vault-engine/commit-gate.mjs" || exit 1',
    '  else',
    '    echo "[vault-engine] puerta de commit omitida: node no está en el PATH" >&2',
    "  fi",
    "fi",
    MARK_END,
    "",
  ].join("\n");
}

function withHookBlock(existing: string | null): string {
  const block = commitGateShimBlock();
  if (existing === null) return `#!/bin/sh\n${block}`;
  const lines = existing.split("\n");
  const first = lines[0]?.startsWith("#!") ? lines[0] : "#!/bin/sh";
  const rest = lines[0]?.startsWith("#!") ? lines.slice(1) : lines;
  return [first, block.trimEnd(), ...rest].join("\n");
}

function withoutHookBlock(content: string): string {
  const start = content.indexOf(MARK_START);
  if (start < 0) return content;
  const endMarker = content.indexOf(MARK_END, start);
  if (endMarker < 0) return content;
  const end = content.indexOf("\n", endMarker) + 1;
  return content.slice(0, start) + content.slice(end);
}

async function gitConfigGet(exec: LintExec, cwd: string): Promise<string | null> {
  const result = await exec(["git", "config", "--get", "core.hooksPath"], cwd, 15_000);
  const value = result.output.trim();
  return result.code === 0 && value ? value : null;
}

export async function isCommitGateInstalled(adapter: CommitGateAdapter): Promise<boolean> {
  return adapter.exists(COMMIT_GATE_SCRIPT_PATH);
}

/** Instala la puerta de commit (opt-in explícito desde el panel). */
export async function installCommitGate(
  adapter: CommitGateAdapter,
  exec: LintExec,
  basePath: string,
  configDir?: string,
): Promise<CommitGateResult> {
  if (await adapter.exists(COMMIT_GATE_SCRIPT_PATH)) return { status: "already" };

  const inside = await exec(["git", "rev-parse", "--is-inside-work-tree"], basePath, 15_000);
  if (inside.code !== 0) return { status: "refused", reason: "not-git" };

  const previousHooksPath = await gitConfigGet(exec, basePath);
  if (previousHooksPath && previousHooksPath !== ".githooks") {
    return { status: "refused", reason: "hooks-path", detail: previousHooksPath };
  }

  try {
    await adapter.mkdir?.(COMMIT_GATE_DIR);
    await adapter.mkdir?.(".githooks");
  } catch {
    // Las carpetas pueden existir ya.
  }
  await adapter.write(COMMIT_GATE_SCRIPT_PATH, commitGateScript(configDir));

  const hookExisted = await adapter.exists(COMMIT_GATE_HOOK_PATH);
  const hookOriginal = hookExisted ? await adapter.read(COMMIT_GATE_HOOK_PATH) : null;
  await adapter.write(COMMIT_GATE_HOOK_PATH, withHookBlock(hookOriginal));

  await adapter.write(
    COMMIT_GATE_INSTALL_PATH,
    `${JSON.stringify(
      { previousHooksPath, hookExisted, installedAt: new Date().toISOString() },
      null,
      2,
    )}\n`,
  );

  if (previousHooksPath !== ".githooks") {
    const configured = await exec(["git", "config", "core.hooksPath", ".githooks"], basePath, 15_000);
    if (configured.code !== 0) {
      // Reversión best-effort de lo escrito.
      try {
        if (hookExisted && hookOriginal !== null) {
          await adapter.write(COMMIT_GATE_HOOK_PATH, hookOriginal);
        } else {
          await adapter.remove(COMMIT_GATE_HOOK_PATH);
        }
        await adapter.remove(COMMIT_GATE_SCRIPT_PATH);
        await adapter.remove(COMMIT_GATE_INSTALL_PATH);
      } catch {
        // Nada más que hacer.
      }
      return { status: "refused", reason: "git-config" };
    }
  }
  await exec(["chmod", "+x", COMMIT_GATE_HOOK_PATH, COMMIT_GATE_SCRIPT_PATH], basePath, 15_000);
  return { status: "installed" };
}

/** Desinstala la puerta restaurando el `core.hooksPath` anterior. */
export async function uninstallCommitGate(
  adapter: CommitGateAdapter,
  exec: LintExec,
  basePath: string,
): Promise<CommitGateResult> {
  if (!(await adapter.exists(COMMIT_GATE_SCRIPT_PATH))) return { status: "not-installed" };

  let previousHooksPath: string | null = null;
  let hookExisted = true;
  try {
    const parsed = JSON.parse(
      await adapter.read(COMMIT_GATE_INSTALL_PATH),
    ) as { previousHooksPath?: string | null; hookExisted?: boolean };
    previousHooksPath = parsed.previousHooksPath ?? null;
    hookExisted = parsed.hookExisted ?? true;
  } catch {
    // Sin registro: se quita el bloque y hooksPath a .githooks si era el nuestro.
  }

  if (await adapter.exists(COMMIT_GATE_HOOK_PATH)) {
    const current = await adapter.read(COMMIT_GATE_HOOK_PATH);
    const cleaned = withoutHookBlock(current);
    if (!hookExisted && cleaned.replace("#!/bin/sh", "").trim() === "") {
      await adapter.remove(COMMIT_GATE_HOOK_PATH);
    } else {
      await adapter.write(COMMIT_GATE_HOOK_PATH, cleaned);
    }
  }

  const currentHooksPath = await gitConfigGet(exec, basePath);
  if (currentHooksPath === ".githooks") {
    if (previousHooksPath) {
      await exec(["git", "config", "core.hooksPath", previousHooksPath], basePath, 15_000);
    } else {
      await exec(["git", "config", "--unset", "core.hooksPath"], basePath, 15_000);
    }
  }

  await adapter.remove(COMMIT_GATE_SCRIPT_PATH);
  try {
    await adapter.remove(COMMIT_GATE_INSTALL_PATH);
  } catch {
    // Ya borrado.
  }
  return { status: "removed" };
}

/** Confirmación + instalación/desinstalación desde el panel (P214). */
export async function confirmCommitGate(
  app: App,
  install: boolean,
  adapter: CommitGateAdapter,
  exec: LintExec,
  basePath: string,
  after: () => void,
): Promise<void> {
  const [{ Notice }, { ConfirmMessageModal }] = await Promise.all([
    import("obsidian"),
    import("../../../ui/modals"),
  ]);
  new ConfirmMessageModal(
    app,
    t("vs.panel.commitGateTitle"),
    t(install ? "vs.panel.commitGateInstallBody" : "vs.panel.commitGateUninstallBody"),
    t(install ? "vs.panel.commitGateInstall" : "vs.panel.commitGateUninstall"),
    () => {
      void (async () => {
        const result = install
          ? await installCommitGate(adapter, exec, basePath, app.vault.configDir)
          : await uninstallCommitGate(adapter, exec, basePath);
        let message: string;
        if (result.status === "installed") message = t("vs.panel.commitGateInstalled");
        else if (result.status === "already") message = t("vs.panel.commitGateAlready");
        else if (result.status === "removed") message = t("vs.panel.commitGateRemoved");
        else if (result.status === "not-installed") message = t("vs.panel.commitGateNotInstalled");
        else if ("reason" in result && result.reason === "not-git") {
          message = t("vs.panel.commitGateRefuseNotGit");
        } else if ("reason" in result && result.reason === "hooks-path") {
          message = t("vs.panel.commitGateRefuseHooksPath", { path: result.detail ?? "" });
        } else {
          message = t("vs.panel.commitGateRefuseConfig");
        }
        new Notice(message);
        after();
      })();
    },
    !install,
  ).open();
}
