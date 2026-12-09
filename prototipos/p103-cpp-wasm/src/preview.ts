import { parse, stringify } from "yaml";
import { showEditor } from "./view";

const prefix = "p103-workflow:";
const oldKey = "p103-wasm-pilot";
const oldPath = "P103 - Repositorios sin actividad.workflow";
const key = (path: string) => prefix + path;
const lookup = (path: string) => localStorage.getItem(key(path))
  ?? (path === oldPath ? localStorage.getItem(oldKey) : null);

void showEditor(document.body, {
  parse, stringify,
  files: () => {
    const paths = Object.keys(localStorage).filter((entry) => entry.startsWith(prefix)).map((entry) => entry.slice(prefix.length));
    if (localStorage.getItem(oldKey) && !paths.includes(oldPath)) paths.push(oldPath);
    return paths.sort();
  },
  load: async (path) => {
    const source = lookup(path);
    if (source === null) throw new Error("No se encuentra el workflow " + path);
    return source;
  },
  save: async (path, source, expected) => {
    if (lookup(path) !== (expected ?? null)) throw new Error("El destino existe o ha cambiado. Ábrelo o elige otro nombre.");
    localStorage.setItem(key(path), source);
  },
}, new AbortController().signal).catch((error: unknown) => {
  const report = document.createElement("p");
  report.textContent = String(error);
  document.body.append(report);
});
