/**
 * Plantilla del script standalone de la puerta de commit (P214/P219): se
 * escribe en `<bóveda>/.vault-engine/commit-gate.mjs`. Sin dependencias de
 * Obsidian ni del plugin: solo lee los protocolos. Cada `__VAULT_ENGINE_X__`
 * se sustituye al instalar por el JSON del valor TS correspondiente
 * (`commitGateScript()`, P229), así que la plantilla sola no es JS válido.
 * Ojo: dentro de la plantilla no puede haber backticks ni `${}`.
 */
export const COMMIT_GATE_TEMPLATE = String.raw`import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

var ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
var CONFIG_DIR = __VAULT_ENGINE_CONFIG_DIR__;
var GATE_DIR = __VAULT_ENGINE_GATE_DIR__;
var PROJECT_PROTOCOL = __VAULT_ENGINE_PROJECT_PROTOCOL__;
var SUBVAULT_PROTOCOL = __VAULT_ENGINE_SUBVAULT_PROTOCOL__;
var DEFAULT_ZONES = __VAULT_ENGINE_DEFAULT_ZONES__;
var TYPES = __VAULT_ENGINE_TYPE_FOLDERS__;
var NOISE = new Set(__VAULT_ENGINE_NOISE_FOLDERS__);
var BINARY_EXT = new Set(__VAULT_ENGINE_BINARY_EXTENSIONS__);
var MAX_FILE_BYTES = __VAULT_ENGINE_MAX_FILE_BYTES__;
var LINK_INDEX_CAP = __VAULT_ENGINE_LINK_INDEX_CAP__;
var DEFAULTS = __VAULT_ENGINE_RULE_DEFAULTS__;
var SCRIPT_NAME = new RegExp(__VAULT_ENGINE_SCRIPT_NAME_SOURCE__);
var LINT_TIMEOUT_MS = __VAULT_ENGINE_LINT_TIMEOUT_MS__;
var LINT_MAX_BUFFER = __VAULT_ENGINE_LINT_MAX_BUFFER__;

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
      maxLines: maxLines === null ? DEFAULTS.maxLines : maxLines,
      script: script || DEFAULTS.script,
      maxWarnings: maxWarnings === null ? DEFAULTS.maxWarnings : maxWarnings,
      maxConsecutiveBlanks: maxBlanks === null ? DEFAULTS.maxConsecutiveBlanks : maxBlanks,
    });
  }
  return out;
}
function isGateNoise(rel, name) {
  if (NOISE.has(name)) return true;
  if (CONFIG_DIR && (rel === CONFIG_DIR || rel.indexOf(CONFIG_DIR + "/") === 0)) return true;
  return false;
}
function walkFiles(dir, prefix, out, cap) {
  var entries;
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (var entry of entries) {
    if (out.size >= cap) return;
    var rel = prefix ? prefix + "/" + entry.name : entry.name;
    if (entry.isDirectory()) {
      if (!isGateNoise(rel, entry.name)) walkFiles(join(dir, entry.name), rel, out, cap);
    } else {
      out.add(rel);
    }
  }
}
function main() {
  var project = readJson(join(ROOT, PROJECT_PROTOCOL)) || {};
  var zones = isRecord(project.zones) ? project.zones : DEFAULT_ZONES;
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
      var sub = readJson(join(ROOT, zones[zk], type, SUBVAULT_PROTOCOL));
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
    // -z y core.quotePath=false: rutas literales aunque tengan acentos (Código, Lógica).
    var out = execFileSync("git", ["-c", "core.quotePath=false", "diff", "--cached", "--name-only", "-z", "--diff-filter=ACM"], { cwd: ROOT, encoding: "utf8" });
    staged = out.split("\u0000").filter(function (s) { return s !== "" && s.indexOf(GATE_DIR + "/") !== 0; });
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
            if (statSync(abs).size > MAX_FILE_BYTES) continue;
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
        if (!SCRIPT_NAME.test(rule.script)) continue;
        var scopeAbs = node.scopePath ? join(ROOT, node.scopePath) : ROOT;
        var pkg = readJson(join(scopeAbs, "package.json"));
        if (!pkg || !isRecord(pkg.scripts) || typeof pkg.scripts[rule.script] !== "string") continue;
        var runner = "bun run";
        if (existsSync(join(scopeAbs, "pnpm-lock.yaml"))) runner = "pnpm run";
        else if (existsSync(join(scopeAbs, "yarn.lock"))) runner = "yarn";
        else if (existsSync(join(scopeAbs, "package-lock.json"))) runner = "npm run";
        var res = spawnSync(runner + " " + rule.script, { cwd: scopeAbs, shell: true, encoding: "utf8", timeout: LINT_TIMEOUT_MS, maxBuffer: LINT_MAX_BUFFER });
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
          walkFiles(ROOT, "", vaultFiles, LINK_INDEX_CAP);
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
