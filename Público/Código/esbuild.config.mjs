import esbuild from "esbuild";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const prod = process.argv[2] === "production";
const codigoRoot = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(codigoRoot, "../..");

await Promise.all([
  esbuild.build({
    entryPoints: [join(codigoRoot, "src/main.ts")],
    bundle: true,
    external: ["obsidian", "@codemirror/state", "@codemirror/view"],
    format: "cjs",
    loader: { ".wasm": "binary" },
    define: { "import.meta.url": '""' },
    target: "es2018",
    logLevel: "info",
    sourcemap: prod ? false : "inline",
    treeShaking: true,
    outfile: join(repoRoot, "main.js"),
  }),
  esbuild.build({
    entryPoints: [join(codigoRoot, "src/styles.css")],
    bundle: true,
    logLevel: "info",
    outfile: join(repoRoot, "styles.css"),
  }),
]);
