import { readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const version = args.find((arg) => !arg.startsWith("--"));

if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  console.error("Uso: bun run bump <x.y.z> [--dry-run]");
  process.exit(1);
}

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const manifest = read("manifest.json");
const pkg = read("package.json");
const versions = read("versions.json");

const minAppVersion = manifest.minAppVersion;
manifest.version = version;
pkg.version = version;
versions[version] = minAppVersion;

const write = (path, data) => {
  console.log(`${dryRun ? "(simulado)" : "actualizado"}: ${path}`);
  if (!dryRun) writeFileSync(path, JSON.stringify(data, null, 2) + "\n");
};

write("manifest.json", manifest);
write("package.json", pkg);
write("versions.json", versions);
console.log(
  `${dryRun ? "Simulado" : "Listo"}: ${version} (minAppVersion ${minAppVersion}). Crea el tag ${version} para publicar.`,
);
