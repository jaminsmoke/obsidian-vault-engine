import type { App } from "obsidian";
import { t } from "../../../core/i18n";
import type { LintExec } from "./user-rule-evaluation";

/**
 * Script standalone de la puerta de commit (P214): se escribe tal cual en
 * `<bóveda>/.vault-engine/commit-gate.mjs` y lo ejecuta el shim del hook.
 * Sin dependencias de Obsidian ni del plugin: solo lee los protocolos.
 * Ojo: dentro de la plantilla no puede haber backticks ni `${}`.
 */
export const COMMIT_GATE_SCRIPT = String.raw`import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

var ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
var TYPES = ["documental", "codigo", "logica"];
var NOISE = new Set(["node_modules", ".git", ".obsidian", "dist", "build", ".trash"]);
var BINARY_EXT = new Set(["png", "jpg", "jpeg", "gif", "webp", "avif", "ico", "pdf", "zip", "gz", "tar", "woff", "woff2", "ttf", "mp3", "mp4", "exe", "dll", "wasm", "bin"]);

function readJson(path) {
  try { return JSON.parse(readFileSync(path, "utf8")); } catch { return null; }
}
function isRecord(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }
function linesOf(content) {
  if (!content) return 0;
  var n = content.split("\n").length;
  return content.endsWith("\n") ? n - 1 : n;
}
function extOf(p) {
  var dot = p.lastIndexOf(".");
  return dot >= 0 ? p.slice(dot + 1).toLowerCase() : "";
}
function inScope(path, scope) {
  return scope === "" || path === scope || path.startsWith(scope + "/");
}
function resolveRules(layers) {
  var ids = [];
  for (var l of layers) {
    for (var r of (l.rules && l.rules.customRules) || []) {
      if (!ids.includes(r.id)) ids.push(r.id);
    }
  }
  var out = [];
  for (var id of ids) {
    var instances = [];
    for (var layer of layers) {
      var found = ((layer.rules && layer.rules.customRules) || []).find(function (x) { return x.id === id; });
      if (found) instances.push(found);
    }
    var kind = instances[instances.length - 1].kind;
    var enabled = !instances.some(function (x) { return x.enabled === false; });
    var name = null;
    var maxLines = null;
    var script = null;
    var maxWarnings = null;
    var maxBlanks = null;
    for (var inst of instances) {
      if (inst.kind !== kind) continue;
      if (inst.name) name = inst.name;
      if (inst.params && typeof inst.params.maxLines === "number") {
        maxLines = maxLines === null ? inst.params.maxLines : Math.min(maxLines, inst.params.maxLines);
      }
      if (inst.params && typeof inst.params.script === "string") script = inst.params.script;
      if (inst.params && typeof inst.params.maxWarnings === "number") {
        maxWarnings = maxWarnings === null ? inst.params.maxWarnings : Math.min(maxWarnings, inst.params.maxWarnings);
      }
      if (inst.params && typeof inst.params.maxConsecutiveBlanks === "number") {
        maxBlanks = maxBlanks === null ? inst.params.maxConsecutiveBlanks : Math.min(maxBlanks, inst.params.maxConsecutiveBlanks);
      }
    }
    out.push({
      id: id, kind: kind, name: name, enabled: enabled,
      maxLines: maxLines === null ? 1000 : maxLines,
      script: script || "lint",
      maxWarnings: maxWarnings === null ? 0 : maxWarnings,
      maxConsecutiveBlanks: maxBlanks === null ? 2 : maxBlanks,
    });
  }
  return out;
}
function walkFiles(dir, prefix, out, cap) {
  var entries;
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (var entry of entries) {
    if (out.size >= cap) return;
    var rel = prefix ? prefix + "/" + entry.name : entry.name;
    if (entry.isDirectory()) {
      if (!NOISE.has(entry.name)) walkFiles(join(dir, entry.name), rel, out, cap);
    } else {
      out.add(rel);
    }
  }
}
function main() {
  var project = readJson(join(ROOT, "project-vault.json")) || {};
  var zones = isRecord(project.zones) ? project.zones : { private: "Privado", public: "Público" };
  var zoneKeys = Object.keys(zones);
  var nodes = [
    { scopePath: "", zoneKey: null, layers: [{ rules: project.rules }] },
  ];
  for (var zk of zoneKeys) {
    nodes.push({
      scopePath: zones[zk],
      zoneKey: zk,
      layers: [
        { rules: project.rules },
        { rules: project.zoneRules && project.zoneRules[zk] },
      ],
    });
    for (var type of TYPES) {
      var subPath = zones[zk] + "/" + type;
      var sub = readJson(join(ROOT, zones[zk], type, "vault.json"));
      if (sub) {
        nodes.push({
          scopePath: subPath,
          zoneKey: zk,
          layers: [
            { rules: project.rules },
            { rules: project.zoneRules && project.zoneRules[zk] },
            { rules: sub.rules },
          ],
        });
      }
    }
  }

  var staged = [];
  try {
    var out = execFileSync("git", ["diff", "--cached", "--name-only", "--diff-filter=ACM"], { cwd: ROOT, encoding: "utf8" });
    staged = out.split("\n").map(function (s) { return s.trim(); }).filter(function (s) { return s !== "" && s.indexOf(".vault-engine/") !== 0; });
  } catch (e) {
    console.error("[vault-engine] commit gate: sin git no se comprueba (" + e.message + ")");
    return 0;
  }

  var violations = 0;
  var warnings = 0;
  var vaultFiles = null;

  function parseCounts(text) {
    var summary = text.match(/(\d+) problems?\s*\(([^)]*)\)/);
    var scopeText = summary ? summary[2] : text;
    var em = scopeText.match(/(\d+) errors?/);
    var wm = scopeText.match(/(\d+) warnings?/);
    return { errors: em ? Number(em[1]) : 0, warnings: wm ? Number(wm[1]) : 0 };
  }

  for (var node of nodes) {
    var rules = resolveRules(node.layers);
    for (var rule of rules) {
      if (!rule.enabled) continue;
      var label = rule.name || rule.kind;
      var inScopeFiles = staged.filter(function (f) { return inScope(f, node.scopePath); });
      if (inScopeFiles.length === 0) continue;

      if (rule.kind === "maxLinesPerFile") {
        for (var file of inScopeFiles) {
          if (BINARY_EXT.has(extOf(file))) continue;
          try {
            var abs = join(ROOT, file);
            if (statSync(abs).size > 1000000) continue;
            var content = readFileSync(abs, "utf8");
            if (content.includes("\0")) continue;
            var n = linesOf(content);
            if (n > rule.maxLines) {
              violations += 1;
              console.error("[vault-engine] " + label + ": " + file + " (" + n + " líneas > " + rule.maxLines + ")");
            }
          } catch { /* archivo legible solo si existe */ }
        }
      }

      if (rule.kind === "markdownClean") {
        for (var mdFile of inScopeFiles) {
          if (extOf(mdFile) !== "md") continue;
          var mdAbs = join(ROOT, mdFile);
          var text;
          try { text = readFileSync(mdAbs, "utf8"); } catch { continue; }
          if (text.includes("\0")) continue;
          var mdLines = text.split("\n");
          var run = 0;
          var runStart = 0;
          mdLines.forEach(function (raw, idx) {
            var line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
            var no = idx + 1;
            if (/[ \t]+$/.test(line)) { violations += 1; console.error("[vault-engine] " + label + ": " + mdFile + ":" + no + " espacios al final"); }
            if (/^[ \t]*\t/.test(line)) { violations += 1; console.error("[vault-engine] " + label + ": " + mdFile + ":" + no + " tabulador en sangría"); }
            if (/^#{1,6}[^\s#]/.test(line)) { violations += 1; console.error("[vault-engine] " + label + ": " + mdFile + ":" + no + " encabezado sin espacio"); }
            if (line.trim() === "") {
              if (run === 0) runStart = no;
              run += 1;
            } else {
              if (run > rule.maxConsecutiveBlanks) { violations += 1; console.error("[vault-engine] " + label + ": " + mdFile + ":" + runStart + " demasiadas líneas en blanco"); }
              run = 0;
            }
          });
          if (run > rule.maxConsecutiveBlanks) { violations += 1; console.error("[vault-engine] " + label + ": " + mdFile + ":" + runStart + " demasiadas líneas en blanco"); }
        }
      }

      if (rule.kind === "lintClean") {
        if (!/^[a-zA-Z0-9][a-zA-Z0-9:_-]*$/.test(rule.script)) continue;
        var scopeAbs = node.scopePath ? join(ROOT, node.scopePath) : ROOT;
        var pkg = readJson(join(scopeAbs, "package.json"));
        if (!pkg || !isRecord(pkg.scripts) || typeof pkg.scripts[rule.script] !== "string") continue;
        var runner = "bun run";
        if (existsSync(join(scopeAbs, "pnpm-lock.yaml"))) runner = "pnpm run";
        else if (existsSync(join(scopeAbs, "yarn.lock"))) runner = "yarn";
        else if (existsSync(join(scopeAbs, "package-lock.json"))) runner = "npm run";
        var res = spawnSync(runner + " " + rule.script, { cwd: scopeAbs, shell: true, encoding: "utf8", timeout: 120000, maxBuffer: 10485760 });
        var output = String(res.stdout || "") + "\n" + String(res.stderr || "");
        var counts = parseCounts(output);
        if (res.status !== 0 || counts.errors > 0 || counts.warnings > rule.maxWarnings) {
          violations += 1;
          console.error("[vault-engine] " + label + ": lint en " + (node.scopePath || "/") + " no pasa (" + counts.errors + " errores, " + counts.warnings + " warnings)");
          var tail = output.trim().split("\n").slice(-30).join("\n");
          if (tail) console.error(tail);
        }
      }

      if (rule.kind === "linkCheck") {
        if (!vaultFiles) {
          vaultFiles = new Set();
          walkFiles(ROOT, "", vaultFiles, 5000);
        }
        for (var lf of inScopeFiles) {
          if (extOf(lf) !== "md") continue;
          var lcontent;
          try { lcontent = readFileSync(join(ROOT, lf), "utf8"); } catch { continue; }
          if (lcontent.includes("\0")) continue;
          var targets = [];
          var m;
          var wikire = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g;
          while ((m = wikire.exec(lcontent)) !== null) targets.push(m[1]);
          var mdre = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
          while ((m = mdre.exec(lcontent)) !== null) targets.push(m[1]);
          for (var rawTarget of targets) {
            var tgt = rawTarget.trim();
            var hashIdx = tgt.indexOf("#");
            if (hashIdx >= 0) tgt = tgt.slice(0, hashIdx);
            if (!tgt || /^(https?:|mailto:)/i.test(tgt)) continue;
            try { tgt = decodeURIComponent(tgt); } catch { /* tal cual */ }
            var dir = lf.includes("/") ? lf.slice(0, lf.lastIndexOf("/")) : "";
            var cand1 = tgt.replace(/^\//, "");
            var cand2 = (dir ? dir + "/" : "") + tgt;
            var ok = vaultFiles.has(cand1) || vaultFiles.has(cand2);
            if (!ok) {
              var base = tgt.split("/").pop();
              for (var vf of vaultFiles) {
                var name = vf.split("/").pop();
                var stem = name.includes(".") ? name.slice(0, name.lastIndexOf(".")) : name;
                if (name === base || stem === base) { ok = true; break; }
              }
            }
            if (!ok) {
              warnings += 1;
              console.error("[vault-engine] aviso " + label + ": " + lf + " -> " + tgt);
            }
          }
        }
      }
    }
  }

  if (violations > 0) {
    console.error("[vault-engine] commit bloqueado: " + violations + " violación(es) de tus reglas");
    return 1;
  }
  if (warnings > 0) {
    console.error("[vault-engine] commit gate: " + warnings + " aviso(s) (no bloquea)");
  }
  return 0;
}

try {
  process.exit(main());
} catch (e) {
  console.error("[vault-engine] commit gate omitido por error interno: " + (e && e.message ? e.message : e));
  process.exit(0);
}
`;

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
  await adapter.write(COMMIT_GATE_SCRIPT_PATH, COMMIT_GATE_SCRIPT);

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
          ? await installCommitGate(adapter, exec, basePath)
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
