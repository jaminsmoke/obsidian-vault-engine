import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const version = args.find((arg) => !arg.startsWith("--"));

if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  console.error("Uso: bun run bump <x.y.z> [--dry-run]");
  process.exit(1);
}

const codigoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = join(codigoRoot, "../..");

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const manifest = read(join(repoRoot, "manifest.json"));
const pkg = read(join(codigoRoot, "package.json"));
const versions = read(join(repoRoot, "versions.json"));

const minAppVersion = manifest.minAppVersion;
manifest.version = version;
pkg.version = version;
versions[version] = minAppVersion;

const write = (path, data) => {
  console.log(`${dryRun ? "(simulado)" : "actualizado"}: ${path}`);
  if (!dryRun) writeFileSync(path, JSON.stringify(data, null, 2) + "\n");
};

write(join(repoRoot, "manifest.json"), manifest);
write(join(codigoRoot, "package.json"), pkg);
write(join(repoRoot, "versions.json"), versions);
console.log(
  `${dryRun ? "Simulado" : "Listo"}: ${version} (minAppVersion ${minAppVersion}). Crea el tag ${version} para publicar.`,
);
