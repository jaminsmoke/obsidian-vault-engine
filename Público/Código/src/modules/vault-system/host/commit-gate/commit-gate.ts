import type { App } from "obsidian";
import { t } from "../../../../core/i18n";
import type { LintExec } from "../../evaluation/lint";

import { COMMIT_GATE_TEMPLATE } from "./commit-gate-script";
import { posix } from "../../../../core/data/paths/posix";
import {
  ALL_VAULT_TYPES,
  PROJECT_VAULT_PROTOCOL_NAME,
  SUBVAULT_PROTOCOL_NAME,
  TYPE_FOLDER,
  ZONE_FOLDER,
} from "../../model/paths";
import { SCRIPT_NAME_PATTERN, USER_RULE_DEFAULTS } from "../../protocol/user-rules";
import { LINT_MAX_BUFFER_BYTES, LINT_TIMEOUT_MS } from "../../evaluation/lint";
import { LINK_INDEX_MIN_FILES } from "../../evaluation/links";
import { BINARY_EXTENSIONS, DEFAULT_CAP, MAX_FILE_BYTES, NOISE_FOLDERS } from "../../evaluation/types";

/** Tiempo máximo de cada `git`/`chmod` al instalar o retirar la puerta. */
const GATE_GIT_TIMEOUT_MS = 15_000;

const COMMIT_GATE_DIR = ".vault-engine";

/**
 * Valores que recibe la plantilla standalone (P229): la fuente única son las
 * constantes TS de los evaluadores, así el gate no puede derivar de ellas.
 */
export function commitGateInjections(configDir = ""): Readonly<Record<string, unknown>> {
  return {
    CONFIG_DIR: posix(configDir),
    GATE_DIR: COMMIT_GATE_DIR,
    PROJECT_PROTOCOL: PROJECT_VAULT_PROTOCOL_NAME,
    SUBVAULT_PROTOCOL: SUBVAULT_PROTOCOL_NAME,
    DEFAULT_ZONES: { ...ZONE_FOLDER },
    TYPE_FOLDERS: ALL_VAULT_TYPES.map((type) => TYPE_FOLDER[type]),
    NOISE_FOLDERS: [...NOISE_FOLDERS],
    BINARY_EXTENSIONS: [...BINARY_EXTENSIONS],
    MAX_FILE_BYTES,
    LINK_INDEX_CAP: Math.max(LINK_INDEX_MIN_FILES, DEFAULT_CAP + 1000),
    RULE_DEFAULTS: { ...USER_RULE_DEFAULTS },
    SCRIPT_NAME_SOURCE: SCRIPT_NAME_PATTERN.source,
    LINT_TIMEOUT_MS,
    LINT_MAX_BUFFER: LINT_MAX_BUFFER_BYTES,
  };
}

/** Script generado con el `configDir` real y las constantes TS inyectadas (P219/P229). */
export function commitGateScript(configDir = ""): string {
  const values = commitGateInjections(configDir);
  return COMMIT_GATE_TEMPLATE.replace(/__VAULT_ENGINE_([A-Z_]+)__/g, (marker, name: string) => {
    if (!(name in values)) throw new Error(`commit gate: marcador sin valor ${marker}`);
    return JSON.stringify(values[name]);
  });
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

export const COMMIT_GATE_SCRIPT_PATH = `${COMMIT_GATE_DIR}/commit-gate.mjs`;
export const COMMIT_GATE_HOOK_PATH = ".githooks/pre-commit";
const COMMIT_GATE_INSTALL_PATH = `${COMMIT_GATE_DIR}/install.json`;

const MARK_START = "# vault-engine:commit-gate:start";
const MARK_END = "# vault-engine:commit-gate:end";

function commitGateShimBlock(): string {
  return [
    MARK_START,
    '_gate_root="$(git rev-parse --show-toplevel 2>/dev/null)"',
    `if [ -n "$_gate_root" ] && [ -f "$_gate_root/${COMMIT_GATE_SCRIPT_PATH}" ]; then`,
    '  if command -v node >/dev/null 2>&1; then',
    `    node "$_gate_root/${COMMIT_GATE_SCRIPT_PATH}" || exit 1`,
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
  const result = await exec(["git", "config", "--get", "core.hooksPath"], cwd, GATE_GIT_TIMEOUT_MS);
  const value = result.output.trim();
  return result.code === 0 && value ? value : null;
}

/** Estado real de la puerta (P237): instalada si existe su script en la bóveda. */
export async function isCommitGateInstalled(
  adapter: Pick<CommitGateAdapter, "exists">,
): Promise<boolean> {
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

  const inside = await exec(["git", "rev-parse", "--is-inside-work-tree"], basePath, GATE_GIT_TIMEOUT_MS);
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
    const configured = await exec(["git", "config", "core.hooksPath", ".githooks"], basePath, GATE_GIT_TIMEOUT_MS);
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
  await exec(["chmod", "+x", COMMIT_GATE_HOOK_PATH, COMMIT_GATE_SCRIPT_PATH], basePath, GATE_GIT_TIMEOUT_MS);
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
      await exec(["git", "config", "core.hooksPath", previousHooksPath], basePath, GATE_GIT_TIMEOUT_MS);
    } else {
      await exec(["git", "config", "--unset", "core.hooksPath"], basePath, GATE_GIT_TIMEOUT_MS);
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
    import("../../../../ui/modals"),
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
