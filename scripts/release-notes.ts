import { readFileSync } from "node:fs";
import { extractReleaseNotes } from "../src/lib/release-notes";

const args = process.argv.slice(2);
const version = args.find((arg) => !arg.startsWith("--"));

function option(name: string): string {
  const index = args.indexOf(name);
  return index >= 0 ? (args[index + 1] ?? "") : "";
}

if (!version) {
  console.error(
    "Uso: bun scripts/release-notes.ts <x.y.z> [--repo owner/name] [--previous-tag tag]",
  );
  process.exit(1);
}

const markdown = readFileSync("ComposioPluginVault/Documentación/release-notes.md", "utf8");
const notes = extractReleaseNotes(markdown, version);
if (!notes) {
  console.error(
    `No hay notas para ${version} en ComposioPluginVault/Documentación/release-notes.md. Añade una sección "## ${version}".`,
  );
  process.exit(1);
}

const parts = [notes];
const repo = option("--repo");
const previousTag = option("--previous-tag");
if (repo && previousTag) {
  parts.push(
    `**Full Changelog**: https://github.com/${repo}/compare/${previousTag}...${version}`,
  );
}

console.log(parts.join("\n\n"));
