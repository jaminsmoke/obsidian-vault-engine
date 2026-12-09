import { t } from "../../../../core/i18n";
import createWasm from "./wasm/editor.mjs";
import wasmBinary from "./wasm/editor.wasm";

export class WorkflowGraphicsError extends Error {
  constructor() { super(t("wf.editor.webgl")); }
}

type Argument = number | string;
type Callbacks = {
  validate: (source: number, target: number) => boolean;
  submit: (source: number, target: number) => void;
  settled: () => void;
  contextMenu: (event: MouseEvent, x: number, y: number) => void;
};

export async function createRenderer(canvas: HTMLCanvasElement, signal: AbortSignal, callbacks: Callbacks) {
  const view = canvas.ownerDocument.defaultView!;
  let pending: [number, number] | undefined;
  let menu: { event: MouseEvent; x: number; y: number } | undefined;
  const wasm = await createWasm({
    canvas, wasmBinary, locateFile: (file) => file, validateLink: callbacks.validate,
    submitLink: (source, target) => { pending = [source, target]; },
  });
  const call = (name: string, result: "number" | null, args: Argument[]) =>
    wasm.ccall("lab_" + name, result, args.map((value) => typeof value), args);
  const send = (name: string, ...args: Argument[]) => { call(name, null, args); wake(); };
  const get = (name: string, ...args: Argument[]) => call(name, "number", args);

  const parseColor = (value: string, fallback: [number, number, number]): [number, number, number] => {
    const text = value.trim();
    const hex = /^#([0-9a-f]{3,8})$/i.exec(text);
    if (hex) {
      const digits = hex[1].length === 3
        ? hex[1].split("").map((digit) => digit + digit).join("")
        : hex[1].slice(0, 6);
      if (digits.length === 6) {
        return [0, 2, 4].map((index) => parseInt(digits.slice(index, index + 2), 16) / 255) as [number, number, number];
      }
    }
    const rgb = /^rgba?\(([^)]+)\)$/i.exec(text);
    if (rgb) {
      const [r, g, b] = rgb[1].split(",").map((part) => Number(part.trim()));
      if ([r, g, b].every(Number.isFinite)) return [r / 255, g / 255, b / 255];
    }
    return fallback;
  };

  const applyTheme = () => {
    const body = canvas.ownerDocument.body;
    const style = view.getComputedStyle(body);
    const color = (name: string, fallback: [number, number, number]) =>
      parseColor(style.getPropertyValue(name), fallback);
    const bg = color("--background-primary", [0.10, 0.09, 0.13]);
    const node = color("--background-secondary", [0.16, 0.15, 0.20]);
    const text = color("--text-normal", [0.86, 0.84, 0.90]);
    const muted = color("--text-muted", [0.65, 0.62, 0.72]);
    const border = color("--background-modifier-border", [0.30, 0.28, 0.36]);
    const accent = color("--interactive-accent", [0.75, 0.64, 0.98]);
    const grid = border;
    call("theme", null, [
      ...bg, ...node, ...text, ...muted, ...border, ...accent, ...grid,
      body.classList.contains("theme-light") ? 1 : 0,
    ]);
    wake();
  };
  let frame = 0;
  let previous = 0;
  let until = 0;
  let settle = 0;
  let renderedFrames = 0;
  const button = (input: number) => input === 1 ? 2 : input === 2 ? 1 : input;
  const listen = { signal };

  const point = (event: MouseEvent): [number, number] => {
    const rect = canvas.getBoundingClientRect();
    return [event.clientX - rect.x, event.clientY - rect.y];
  };

  function wake() {
    until = view.performance.now() + 550;
    if (!frame && !signal.aborted) frame = view.requestAnimationFrame(draw);
  }

  function draw(now: number) {
    frame = 0;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width > 0 && height > 0) {
      const scale = view.devicePixelRatio || 1;
      const pixelsX = Math.round(width * scale);
      const pixelsY = Math.round(height * scale);
      if (canvas.width !== pixelsX) canvas.width = pixelsX;
      if (canvas.height !== pixelsY) canvas.height = pixelsY;
      call("frame", null, [width, height, scale, Math.min(0.1, (now - previous) / 1000) || 1 / 60]);
      renderedFrames++;
      if (!canvas.dataset.ready) canvas.dataset.ready = "true";
    }
    previous = now;
    if (pending) {
      const action = pending;
      pending = undefined;
      callbacks.submit(...action);
    }
    if (settle > 0 && --settle === 0) callbacks.settled();
    if (menu) {
      const { event, x, y } = menu;
      menu = undefined;
      callbacks.contextMenu(event, get("canvas_x", x, y), get("canvas_y", x, y));
    }
    if (!frame && !signal.aborted && now < until) frame = view.requestAnimationFrame(draw);
    else if (!frame) canvas.dataset.renderedFrames = String(renderedFrames);
  }

  signal.throwIfAborted();
  if (!get("init", "#" + canvas.id)) {
    call("shutdown", null, []);
    throw new WorkflowGraphicsError();
  }
  applyTheme();
  const resize = new ResizeObserver(wake);
  resize.observe(canvas);
  signal.addEventListener("abort", () => {
    view.cancelAnimationFrame(frame);
    resize.disconnect();
    call("shutdown", null, []);
  }, { once: true });
  canvas.addEventListener("pointerdown", (event) => {
    if (event.button > 2) return;
    canvas.focus();
    canvas.setPointerCapture(event.pointerId);
    send("pointer", ...point(event), button(event.button), 1);
  }, listen);
  canvas.addEventListener("pointermove", (event) => send("pointer", ...point(event), -1, 0), listen);
  canvas.addEventListener("pointerup", (event) => {
    if (event.button > 2) return;
    if (event.button === 0) settle = 2;
    send("pointer", ...point(event), button(event.button), 0);
  }, listen);
  canvas.addEventListener("pointercancel", () => {
    settle = 2;
    for (let index = 0; index < 3; index++) send("pointer", -1, -1, index, 0);
  }, listen);
  canvas.addEventListener("wheel", (event) => {
    event.preventDefault();
    const flags = event.deltaMode === 1 ? 3 : 100;
    send("wheel", -event.deltaX / flags, -event.deltaY / flags);
  }, { passive: false, signal });
  canvas.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    const [x, y] = point(event);
    menu = { event, x, y };
    send("pointer", x, y, -1, 0);
  }, listen);
  wake();
  return { send, get, theme: applyTheme };
}

export type Renderer = Awaited<ReturnType<typeof createRenderer>>;
