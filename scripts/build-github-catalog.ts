import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { basename, join } from "node:path";
import { gunzipSync } from "node:zlib";
import { isWriteTool } from "../src/blocks/helpers";
import { functionalGroup } from "../src/lib/tool-groups";

type Tool = {
  slug: string;
  name: string;
  description?: string;
  tags?: string[];
};

type Coverage = {
  estado: "completado" | "parcial" | "sin integrar";
  ficha: string;
};

const VAULT = "ComposioPluginVault";
const GITHUB = join(VAULT, "Documentación/Desarrollo/Conexiones/GitHub");
const OUT = join(GITHUB, "Catálogo");
const BASE = join(GITHUB, "Catálogo.base");
const CACHE = join(
  VAULT,
  ".obsidian/plugins/composio-tools/tools-cache.json.gz",
);

const SLUG = /\b(GITHUB_[A-Z0-9_]+)\b/g;

function markdownFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "Catálogo") out.push(...markdownFiles(path));
    } else if (entry.name.endsWith(".md")) {
      out.push(path);
    }
  }
  return out;
}

function collectCoverage(): Map<string, Coverage> {
  const files = [
    ...markdownFiles(GITHUB),
    ...markdownFiles(join(VAULT, "Paneles")),
  ];
  const stats = new Map<string, Map<string, { code: number; prose: number }>>();

  const add = (slug: string, ficha: string, field: "code" | "prose"): void => {
    let tools = stats.get(slug);
    if (!tools) {
      tools = new Map();
      stats.set(slug, tools);
    }
    const current = tools.get(ficha) ?? { code: 0, prose: 0 };
    current[field] += 1;
    tools.set(ficha, current);
  };

  for (const file of files) {
    const text = readFileSync(file, "utf8");
    const ficha = basename(file, ".md");

    const samples = [
      ...[...text.matchAll(/```composio[\s\S]*?```/g)].map((m) => m[0]),
      ...[...text.matchAll(/`composio:[^`]*`/g)].map((m) => m[0]),
    ];
    for (const sample of samples) {
      for (const match of sample.matchAll(SLUG)) add(match[1], ficha, "code");
    }

    const prose = text
      .replace(/```[\s\S]*?```/g, "")
      .replace(/`composio:[^`]*`/g, "");
    for (const match of prose.matchAll(SLUG)) add(match[1], ficha, "prose");
  }

  const coverage = new Map<string, Coverage>();
  for (const [slug, tools] of stats) {
    const best = [...tools.entries()].sort(
      ([a, left], [b, right]) =>
        right.code - left.code ||
        right.prose - left.prose ||
        a.localeCompare(b),
    )[0];
    if (!best) continue;
    const [ficha, score] = best;
    coverage.set(slug, {
      estado:
        score.code > 0 ? "completado" : score.prose > 0 ? "parcial" : "sin integrar",
      ficha,
    });
  }
  return coverage;
}

function yamlString(value: string): string {
  return JSON.stringify(value);
}

function baseDefinition(): string {
  return `filters:
  and:
    - file.inFolder("Documentación/Desarrollo/Conexiones/GitHub/Catálogo")
properties:
  note.nombre:
    displayName: Herramienta
  note.familia:
    displayName: Familia
  note.tipo:
    displayName: Tipo
  note.estado:
    displayName: Estado
  note.ficha:
    displayName: Ficha
views:
  - type: table
    name: Catálogo
    order:
      - file.name
      - note.nombre
      - note.familia
      - note.tipo
      - note.estado
      - note.ficha
    sort:
      - property: note.familia
        direction: ASC
      - property: note.nombre
        direction: ASC
  - type: table
    name: Completadas
    filters:
      and:
        - 'note.estado == "completado"'
    order:
      - file.name
      - note.nombre
      - note.familia
      - note.tipo
      - note.ficha
    sort:
      - property: note.familia
        direction: ASC
  - type: table
    name: Pendientes
    filters:
      and:
        - 'note.estado != "completado"'
    order:
      - file.name
      - note.nombre
      - note.familia
      - note.tipo
      - note.estado
      - note.ficha
    sort:
      - property: note.familia
        direction: ASC
  - type: table
    name: Escritura
    filters:
      and:
        - 'note.tipo == "escritura"'
    order:
      - file.name
      - note.nombre
      - note.familia
      - note.estado
      - note.ficha
    sort:
      - property: note.estado
        direction: ASC
  - type: table
    name: Lectura
    filters:
      and:
        - 'note.tipo == "lectura"'
    order:
      - file.name
      - note.nombre
      - note.familia
      - note.estado
      - note.ficha
    sort:
      - property: note.estado
        direction: ASC
  - type: table
    name: Por familia
    groupBy:
      property: note.familia
      direction: ASC
    order:
      - file.name
      - note.nombre
      - note.tipo
      - note.estado
      - note.ficha
`;
}

const raw = JSON.parse(
  gunzipSync(readFileSync(CACHE)).toString("utf8"),
) as { items: Tool[] };
const tools = raw.items.filter((tool) => tool.slug.startsWith("GITHUB_"));
const coverage = collectCoverage();

mkdirSync(OUT, { recursive: true });
const expected = new Set(tools.map((tool) => `${tool.slug}.md`));
for (const file of readdirSync(OUT)) {
  if (file.endsWith(".md") && !expected.has(file)) unlinkSync(join(OUT, file));
}

const counts = {
  completado: 0,
  parcial: 0,
  "sin integrar": 0,
  lectura: 0,
  escritura: 0,
};

for (const tool of tools) {
  const found = coverage.get(tool.slug);
  const estado = found?.estado ?? "sin integrar";
  const ficha = found?.ficha ?? "";
  const tipo = isWriteTool(tool) ? "escritura" : "lectura";
  const familia = functionalGroup(tool);
  counts[estado] += 1;
  counts[tipo] += 1;

  const note = `---
tags:
  - composio
  - github-tool
slug: ${yamlString(tool.slug)}
nombre: ${yamlString(tool.name)}
familia: ${yamlString(familia)}
tipo: ${yamlString(tipo)}
estado: ${yamlString(estado)}
ficha: ${yamlString(ficha ? `[[${ficha}]]` : "")}
---

# ${tool.name}

Tool \`${tool.slug}\` · ${tipo} · ${familia}.${ficha ? ` Ficha: [[${ficha}]].` : " Sin ficha todavía."}
`;
  writeFileSync(join(OUT, `${tool.slug}.md`), note, "utf8");
}

writeFileSync(BASE, baseDefinition(), "utf8");

console.log(
  `Catálogo: ${tools.length} tools · ${counts.completado} completadas · ${counts.parcial} parciales · ${counts["sin integrar"]} sin integrar`,
);
console.log(
  `Tipo: ${counts.lectura} de lectura · ${counts.escritura} de escritura`,
);
if (!existsSync(BASE)) throw new Error("No se generó Catálogo.base");
