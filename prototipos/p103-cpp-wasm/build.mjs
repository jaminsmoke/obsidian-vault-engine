import { build } from "esbuild";
import { copyFile, mkdir, readFile } from "node:fs/promises";

const root = new URL("./", import.meta.url);
const dist = new URL("dist/", root);
const preview = new URL("preview/", dist);
const license = await Promise.all([".deps/imgui/LICENSE.txt", ".deps/imgui-node-editor/LICENSE"].map(
  async (path) => "/*!\n" + (await readFile(new URL(path, root), "utf8")).trim() + "\n*/",
));
const base = {
  absWorkingDir: import.meta.dirname,
  bundle: true,
  minify: true,
  target: "es2022",
  loader: { ".workflow": "text" },
  banner: { js: license.join("\n") },
};
await mkdir(preview, { recursive: true });
await Promise.all([
  build({ ...base, entryPoints: ["src/plugin.ts"], external: ["obsidian"], format: "cjs",
    define: { "import.meta.url": '""' }, outfile: "dist/main.js" }),
  build({ ...base, entryPoints: ["src/preview.ts"], format: "esm", outfile: "dist/preview/main.js" }),
  copyFile(new URL("manifest.json", root), new URL("manifest.json", dist)),
  copyFile(new URL("index.html", root), new URL("index.html", preview)),
  copyFile(new URL("src/styles.css", root), new URL("styles.css", dist)),
  copyFile(new URL("src/styles.css", root), new URL("styles.css", preview)),
]);
