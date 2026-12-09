import { createRenderer } from "./native";
import { loadPilot } from "./pilot";

type Host = {
  parse: (source: string) => unknown;
  read: () => Promise<string | undefined>;
  save: (text: string) => Promise<void>;
};

function step(signal: AbortSignal, ms: number) {
  return new Promise<void>((resolve) => {
    const timer = setTimeout(finish, ms);
    function finish() {
      clearTimeout(timer);
      signal.removeEventListener("abort", finish);
      resolve();
    }
    signal.addEventListener("abort", finish, { once: true });
  });
}

let viewCounter = 0;
export async function showPilot(host: HTMLElement, storage: Host, signal: AbortSignal) {
  const doc = host.ownerDocument;
  const lab = doc.createElement("section");
  lab.className = "p103-wasm";
  const title = doc.createElement("h2");
  title.textContent = "Repositorios sin actividad";
  const bar = doc.createElement("div");
  bar.className = "p103-wasm-toolbar";
  const field = doc.createElement("label");
  field.textContent = "Días sin actividad";
  const days = doc.createElement("input");
  days.type = "number";
  days.min = "0";
  days.step = "1";
  days.value = "30";
  days.required = true;
  field.append(days);
  const button = (text: string) => {
    const element = doc.createElement("button");
    element.type = "button";
    element.disabled = true;
    element.textContent = text;
    bar.append(element);
    return element;
  };
  bar.append(field);
  const run = button("Simular ejecución");
  const fit = button("Encuadrar");
  const save = button("Guardar copia");
  const status = doc.createElement("p");
  status.setAttribute("role", "status");
  status.textContent = "Cargando editor C++/WASM…";
  const canvas = doc.createElement("canvas");
  canvas.id = "p103-wasm-canvas-" + ++viewCounter;
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", "Grafo de repositorios. Arrastra un nodo. Usa el botón derecho para mover el lienzo y la rueda para acercar la vista.");
  lab.append(title, bar, status, canvas);
  host.replaceChildren(lab);

  const pilot = loadPilot(storage.parse, await storage.read());
  const renderer = await createRenderer(canvas, signal);
  pilot.populate(renderer);
  status.textContent = pilot.nodes + " nodos · C++/WASM con WebGL 2";
  run.disabled = fit.disabled = save.disabled = false;
  fit.onclick = () => renderer.send("fit");
  save.onclick = async () => {
    save.disabled = true;
    try {
      await storage.save(pilot.serialize(renderer));
      status.textContent = "Copia guardada";
    } catch (error) {
      status.textContent = String(error);
    } finally {
      save.disabled = false;
    }
  };
  run.onclick = async () => {
    if (!days.reportValidity()) return;
    run.disabled = true;
    try {
      const { events, rows } = await pilot.run(days.valueAsNumber);
      pilot.reset(renderer);
      for (const event of events) {
        signal.throwIfAborted();
        if ("link" in event) {
          renderer.send("link_state", event.link, 1);
          await step(signal, 290);
          signal.throwIfAborted();
          renderer.send("link_state", event.link, 0);
        } else {
          renderer.send("node_state", event.node, event.state);
          if (event.state === 1) {
            status.textContent = "Ejecutando · " + event.label;
            await step(signal, 320);
          }
        }
      }
      status.textContent = "Simulación completada · " + rows + " de 2 repositorios sin actividad";
    } catch (error) {
      if (!signal.aborted) status.textContent = String(error);
    } finally {
      run.disabled = false;
    }
  };
}
