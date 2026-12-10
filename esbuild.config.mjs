import esbuild from "esbuild";

const prod = process.argv[2] === "production";

await Promise.all([
  esbuild.build({
    entryPoints: ["Público/Código/src/main.ts"],
    bundle: true,
    external: ["obsidian", "@codemirror/state", "@codemirror/view"],
    format: "cjs",
    loader: { ".wasm": "binary" },
    define: { "import.meta.url": '""' },
    target: "es2018",
    logLevel: "info",
    sourcemap: prod ? false : "inline",
    treeShaking: true,
    outfile: "main.js",
  }),
  esbuild.build({
    entryPoints: ["Público/Código/src/styles.css"],
    bundle: true,
    logLevel: "info",
    outfile: "styles.css",
  }),
]);
