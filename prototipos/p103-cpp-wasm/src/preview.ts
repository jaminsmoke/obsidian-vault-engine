import { showPilot } from "./view";
declare const __PILOT_BLOCKS__: Record<string, unknown>;

void showPilot(document.body, {
  parse: (source) => __PILOT_BLOCKS__[source],
  read: () => Promise.resolve(localStorage.getItem("p103-wasm-pilot") ?? undefined),
  save: async (source) => { localStorage.setItem("p103-wasm-pilot", source); },
}, new AbortController().signal).catch((error: unknown) => {
  const report = document.createElement("p");
  report.textContent = String(error);
  document.body.append(report);
});
