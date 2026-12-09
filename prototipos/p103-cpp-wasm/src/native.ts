import createWasm from "../.generated/editor.mjs";

type Argument = number | string;
type Wasm = {
  ccall(name: string, result: "number" | null, types: string[], values: Argument[]): number;
};

export async function createRenderer(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const view = canvas.ownerDocument.defaultView!;
  const wasm: Wasm = await createWasm({ canvas });
  const call = (name: string, result: "number" | null, args: Argument[]) =>
    wasm.ccall("lab_" + name, result, args.map((value) => typeof value), args);
  const send = (name: string, ...args: Argument[]) => { call(name, null, args); };
  const get = (name: string, ...args: Argument[]) => call(name, "number", args);
  let frame = 0;
  let previous = 0;
  const button = (input: number) => input === 1 ? 2 : input === 2 ? 1 : input;
  const listen = { signal };
  const point = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    return [event.clientX - rect.x, event.clientY - rect.y];
  };

  function draw(now: number) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width > 0 && height > 0) {
      const scale = view.devicePixelRatio || 1;
      const pixelsX = Math.round(width * scale);
      const pixelsY = Math.round(height * scale);
      if (canvas.width !== pixelsX) canvas.width = pixelsX;
      if (canvas.height !== pixelsY) canvas.height = pixelsY;
      send("frame", width, height, scale, Math.min(0.1, (now - previous) / 1000) || 1 / 60);
      canvas.dataset.ready = "true";
    }
    previous = now;
    frame = view.requestAnimationFrame(draw);
  }

  signal.throwIfAborted();
  if (!get("init", "#" + canvas.id)) {
    send("shutdown");
    throw new Error("No se pudo iniciar WebGL 2 en esta vista.");
  }
  signal.addEventListener("abort", () => {
    view.cancelAnimationFrame(frame);
    send("shutdown");
  }, { once: true });
  canvas.addEventListener("pointerdown", (event) => {
    if (event.button > 2) return;
    canvas.focus();
    canvas.setPointerCapture(event.pointerId);
    send("pointer", ...point(event), button(event.button), 1);
  }, listen);
  canvas.addEventListener("pointermove", (event) => send("pointer", ...point(event), -1, 0), listen);
  canvas.addEventListener("pointerup", (event) => {
    if (event.button <= 2) send("pointer", ...point(event), button(event.button), 0);
  }, listen);
  canvas.addEventListener("pointercancel", () => {
    for (let index = 0; index < 3; index++) send("pointer", -1, -1, index, 0);
  }, listen);
  canvas.addEventListener("wheel", (event) => {
    event.preventDefault();
    const flags = event.deltaMode === 1 ? 3 : 100;
    send("wheel", -event.deltaX / flags, -event.deltaY / flags);
  }, { passive: false, signal });
  canvas.addEventListener("contextmenu", (event) => event.preventDefault(), listen);
  frame = view.requestAnimationFrame(draw);
  return { send, get };
}

export type Renderer = Awaited<ReturnType<typeof createRenderer>>;
