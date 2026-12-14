import { t } from "../../../../../core/i18n";
import { pinColor, pinSpecOfKind } from "../../nodes/pin-types";
import {
  centerOn,
  createCamera,
  distanceToLink,
  fitCamera,
  hitNodeIn,
  linkControls,
  nodeBodyHeight,
  pinCenter,
  screenToWorld,
  shortenLabel,
  zoomAt,
  HEADER_HEIGHT,
  NODE_WIDTH,
  PIN_LABEL_GAP,
  type Camera,
  type HitRect,
  type Point,
  type Rect,
} from "./renderer-geometry";
import { headerSubtitleCss } from "./renderer-contrast";
import { drawHeaderIcon, headerStyleFor } from "./renderer-icons";

/**
 * Renderer TypeScript del editor de workflows (P218): Canvas 2D sin WebGL
 * ni WASM. Expone `send/get/theme`, la interfaz de comandos que consumen
 * `scene` y `surface`.
 */
export type Renderer = {
  send: (name: string, ...args: Array<string | number>) => void;
  get: (name: string, ...args: number[]) => number;
  theme: () => void;
};

class WorkflowGraphicsError extends Error {
  constructor() {
    super(t("wf.editor.canvasFailed"));
  }
}

type Callbacks = {
  validate: (source: number, target: number) => boolean;
  submit: (source: number, target: number) => void;
  settled: () => void;
  contextMenu: (event: MouseEvent, x: number, y: number) => void;
};

type Rgb = [number, number, number];
type Palette = {
  bg: Rgb;
  nodeBg: Rgb;
  text: Rgb;
  muted: Rgb;
  border: Rgb;
  accent: Rgb;
  grid: Rgb;
  light: boolean;
};

type NodeData = {
  id: number;
  title: string;
  detail: string;
  annotation: string;
  appearance: string;
  x: number;
  y: number;
  state: number;
  status: string;
  /** Borde de aviso: la acción de Composio escribe (P264). */
  warn?: boolean;
};
type PinData = { id: number; nodeId: number; kind: number; input: boolean; row: number; label: string };
type LinkData = { id: number; source: number; target: number; kind: number; active: boolean };

type Drag =
  | { kind: "node"; id: number; dx: number; dy: number }
  | { kind: "pan"; startX: number; startY: number; offsetX: number; offsetY: number }
  | { kind: "link"; from: number; current: Point; hoverPin: number; valid: boolean };


function rgbCss(rgb: Rgb, alpha = 1): string {
  const channel = (value: number) => Math.round(Math.min(1, Math.max(0, value)) * 255);
  return `rgba(${channel(rgb[0])},${channel(rgb[1])},${channel(rgb[2])},${alpha})`;
}

function hexToRgb(hex: number): Rgb {
  return [((hex >> 16) & 0xff) / 255, ((hex >> 8) & 0xff) / 255, (hex & 0xff) / 255];
}

function lerpRgb(a: Rgb, b: Rgb, t: number): Rgb {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

export function createRenderer(canvas: HTMLCanvasElement, signal: AbortSignal, callbacks: Callbacks): Renderer {
  const view = canvas.ownerDocument.defaultView;
  const ctx = canvas.getContext("2d");
  if (!view || !ctx) throw new WorkflowGraphicsError();

  const nodes = new Map<number, NodeData>();
  const pins = new Map<number, PinData>();
  const pinsByNode = new Map<number, PinData[]>();
  const links = new Map<number, LinkData>();
  let palette: Palette = {
    bg: [0.1, 0.09, 0.13],
    nodeBg: [0.16, 0.15, 0.2],
    text: [0.86, 0.84, 0.9],
    muted: [0.65, 0.62, 0.72],
    border: [0.3, 0.28, 0.36],
    accent: [0.75, 0.64, 0.98],
    grid: [0.3, 0.28, 0.36],
    light: false,
  };
  let fontFamily = "sans-serif";
  let camera: Camera = createCamera();
  let needsFit = true;
  let selected = { node: 0, link: 0 };
  let lastHover: Point | undefined;
  let drag: Drag | undefined;
  let frame = 0;
  let renderedFrames = 0;
  let pulseUntil = 0;

  const pinsOf = (nodeId: number): PinData[] => pinsByNode.get(nodeId) ?? [];
  function upsertPin(pin: PinData): void {
    const previous = pins.get(pin.id);
    if (previous && previous.nodeId !== pin.nodeId) {
      const old = pinsByNode.get(previous.nodeId);
      if (old) pinsByNode.set(previous.nodeId, old.filter((item) => item.id !== pin.id));
    }
    pins.set(pin.id, pin);
    const list = pinsByNode.get(pin.nodeId) ?? [];
    const at = list.findIndex((item) => item.id === pin.id);
    if (at >= 0) list[at] = pin;
    else list.push(pin);
    pinsByNode.set(pin.nodeId, list);
  }
  function dropNodePins(nodeId: number): PinData[] {
    const list = pinsByNode.get(nodeId) ?? [];
    pinsByNode.delete(nodeId);
    return list;
  }
  const nodeRect = (node: NodeData): Rect => ({
    x: node.x,
    y: node.y,
    width: NODE_WIDTH,
    height: nodeBodyHeight(pinsOf(node.id)),
  });
  const pinPoint = (pin: PinData): Point | undefined => {
    const node = nodes.get(pin.nodeId);
    return node ? pinCenter({ x: node.x, y: node.y }, pin) : undefined;
  };
  const viewport = () => ({ width: canvas.clientWidth, height: canvas.clientHeight });

  function parseColor(value: string, fallback: Rgb): Rgb {
    const text = value.trim();
    const hex = /^#([0-9a-f]{3,8})$/i.exec(text);
    if (hex) {
      const digits = hex[1].length === 3 ? hex[1].split("").map((d) => d + d).join("") : hex[1].slice(0, 6);
      if (digits.length === 6) {
        return [0, 2, 4].map((i) => parseInt(digits.slice(i, i + 2), 16) / 255) as Rgb;
      }
    }
    const rgb = /^rgba?\(([^)]+)\)$/i.exec(text);
    if (rgb) {
      const parts = rgb[1].split(",").map((part) => Number(part.trim()));
      if ([parts[0], parts[1], parts[2]].every(Number.isFinite)) {
        return [parts[0] / 255, parts[1] / 255, parts[2] / 255] as Rgb;
      }
    }
    return fallback;
  }

  function applyTheme(): void {
    const body = canvas.ownerDocument.body;
    const style = view!.getComputedStyle(body);
    const color = (name: string, fallback: Rgb) => parseColor(style.getPropertyValue(name), fallback);
    palette = {
      bg: color("--background-primary", palette.bg),
      nodeBg: color("--background-secondary", palette.nodeBg),
      text: color("--text-normal", palette.text),
      muted: color("--text-muted", palette.muted),
      border: color("--background-modifier-border", palette.border),
      accent: color("--interactive-accent", palette.accent),
      grid: color("--background-modifier-border", palette.grid),
      light: body.classList.contains("theme-light"),
    };
    fontFamily = style.getPropertyValue("--font-text").trim() || "sans-serif";
    requestDraw();
  }

  function pinColorRgb(kind: number): Rgb {
    // Un solo origen de color por tipo de pin (P256): `node-palette.ts`.
    const color = pinColor(pinSpecOfKind(kind));
    const rgb: Rgb = color === undefined
      ? [0.95, 0.95, 0.95]
      : [((color >> 16) & 255) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255];
    return palette.light ? ([rgb[0] * 0.68, rgb[1] * 0.68, rgb[2] * 0.68] as Rgb) : rgb;
  }

  function stateColorRgb(state: number): Rgb {
    switch (state) {
      case 1:
        return [1, 0.72, 0.34];
      case 2:
        return [0.36, 0.78, 0.54];
      case 3:
        return [0.93, 0.36, 0.43];
      case 4:
        return [0.45, 0.67, 0.88];
      default:
        return palette.border;
    }
  }

  function accentRgbFor(appearance: string): Rgb {
    const accent = headerStyleFor(appearance).accent;
    return hexToRgb(accent);
  }

  function requestDraw(): void {
    if (frame || signal.aborted) return;
    frame = view!.requestAnimationFrame(() => {
      frame = 0;
      draw();
      if (!signal.aborted && view!.performance.now() < pulseUntil) requestDraw();
    });
  }

  function fitToContent(): void {
    const size = viewport();
    if (size.width <= 0 || size.height <= 0 || nodes.size === 0) return;
    camera = fitCamera([...nodes.values()].map(nodeRect), size, 48);
  }

  function revealSelection(): void {
    const node = nodes.get(selected.node);
    if (!node) return;
    const rect = nodeRect(node);
    camera = centerOn(camera, { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }, viewport());
  }

  function roundRectPath(x: number, y: number, width: number, height: number, radius: number): void {
    const r = Math.min(radius, width / 2, height / 2);
    ctx!.beginPath();
    ctx!.moveTo(x + r, y);
    ctx!.lineTo(x + width - r, y);
    ctx!.arcTo(x + width, y, x + width, y + r, r);
    ctx!.lineTo(x + width, y + height - r);
    ctx!.arcTo(x + width, y + height, x + width - r, y + height, r);
    ctx!.lineTo(x + r, y + height);
    ctx!.arcTo(x, y + height, x, y + height - r, r);
    ctx!.lineTo(x, y + r);
    ctx!.arcTo(x, y, x + r, y, r);
    ctx!.closePath();
  }

  function fitText(text: string, maxWidth: number): string {
    if (ctx!.measureText(text).width <= maxWidth) return text;
    let clipped = text;
    while (clipped.length > 0 && ctx!.measureText(clipped + "...").width > maxWidth) {
      clipped = clipped.slice(0, -1);
    }
    return clipped + "...";
  }

  function drawLinkPath(a: Point, b: Point): void {
    const [c1, c2] = linkControls(a, b);
    ctx!.beginPath();
    ctx!.moveTo(a.x, a.y);
    ctx!.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, b.x, b.y);
  }

  function drawPin(pin: PinData, connected: boolean): void {
    const center = pinPoint(pin);
    if (!center) return;
    const color = rgbCss(pinColorRgb(pin.kind));
    ctx!.save();
    ctx!.strokeStyle = color;
    ctx!.fillStyle = color;
    ctx!.lineWidth = 1.8;
    if (pin.kind === 0) {
      // Chevron de flujo mirando a la derecha (cabe en pinGlyphExtent(0)).
      ctx!.beginPath();
      ctx!.moveTo(center.x - 6, center.y - 5);
      ctx!.lineTo(center.x + 1, center.y - 5);
      ctx!.lineTo(center.x + 7, center.y);
      ctx!.lineTo(center.x + 1, center.y + 5);
      ctx!.lineTo(center.x - 6, center.y + 5);
      ctx!.closePath();
      if (connected) ctx!.fill();
      else ctx!.stroke();
    } else {
      ctx!.beginPath();
      ctx!.arc(center.x, center.y, 5, 0, Math.PI * 2);
      if (connected) ctx!.fill();
      else ctx!.stroke();
    }
    const label = shortenLabel(pin.label, 14);
    ctx!.font = `12px ${fontFamily}`;
    ctx!.fillStyle = rgbCss(palette.text);
    ctx!.textBaseline = "middle";
    if (pin.input) {
      ctx!.textAlign = "left";
      ctx!.fillText(label, center.x + PIN_LABEL_GAP, center.y);
    } else {
      ctx!.textAlign = "right";
      ctx!.fillText(label, center.x - PIN_LABEL_GAP, center.y);
    }
    ctx!.restore();
  }

  function drawNode(node: NodeData, connectedPins: Set<number>, hoveredId: number | undefined): void {
    const rect = nodeRect(node);
    const isSelected = selected.node === node.id;
    const isHovered = hoveredId === node.id;
    const accent = accentRgbFor(node.appearance);

    fillNodeBody(rect, node, accent);
    drawPinRow(node, connectedPins);

    ctx!.save();
    roundRectPath(rect.x, rect.y, rect.width, rect.height, 8);
    const border =
      node.state !== 0
        ? stateColorRgb(node.state)
        : node.warn
          ? [0.85, 0.35, 0.22] as Rgb
          : isSelected || isHovered
            ? palette.accent
            : palette.border;
    ctx!.strokeStyle = rgbCss(border);
    ctx!.lineWidth = isSelected || isHovered ? 2.2 : 1.4;
    ctx!.stroke();
    ctx!.restore();
  }

  function fillNodeBody(rect: Rect, node: NodeData, accent: Rgb): void {
    ctx!.save();
    roundRectPath(rect.x, rect.y, rect.width, rect.height, 8);
    ctx!.fillStyle = rgbCss(palette.nodeBg);
    ctx!.fill();
    ctx!.clip();
    const upper = lerpRgb(palette.nodeBg, accent, palette.light ? 0.58 : 0.82);
    const lower = lerpRgb(palette.nodeBg, accent, palette.light ? 0.42 : 0.58);
    const gradient = ctx!.createLinearGradient(0, rect.y, 0, rect.y + HEADER_HEIGHT);
    gradient.addColorStop(0, rgbCss(upper));
    gradient.addColorStop(1, rgbCss(lower));
    ctx!.fillStyle = gradient;
    ctx!.fillRect(rect.x, rect.y, rect.width, HEADER_HEIGHT);
    ctx!.fillStyle = rgbCss(lerpRgb(palette.border, accent, palette.light ? 0.39 : 0.54));
    ctx!.fillRect(rect.x, rect.y + HEADER_HEIGHT - 1, rect.width, 1);

    drawHeaderIcon(ctx!, node.appearance, rect.x + 20, rect.y + HEADER_HEIGHT / 2, "rgb(255,255,255)");
    ctx!.textBaseline = "top";
    ctx!.textAlign = "left";
    ctx!.font = `600 14px ${fontFamily}`;
    ctx!.fillStyle = rgbCss(palette.text);
    ctx!.fillText(fitText(node.title, NODE_WIDTH - 44), rect.x + 36, rect.y + 8);
    if (node.annotation) {
      ctx!.font = `11px ${fontFamily}`;
      ctx!.fillStyle = headerSubtitleCss(palette.light);
      ctx!.fillText(fitText(node.annotation, NODE_WIDTH - 44), rect.x + 36, rect.y + 28);
    }
    ctx!.restore();
  }

  function drawPinRow(node: NodeData, connectedPins: Set<number>): void {
    for (const pin of pinsOf(node.id)) drawPin(pin, connectedPins.has(pin.id));
  }

  function draw(): void {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width <= 0 || height <= 0 || signal.aborted) return;
    const scale = view!.devicePixelRatio || 1;
    const pixelsX = Math.round(width * scale);
    const pixelsY = Math.round(height * scale);
    if (canvas.width !== pixelsX) canvas.width = pixelsX;
    if (canvas.height !== pixelsY) canvas.height = pixelsY;
    if (needsFit) {
      fitToContent();
      needsFit = false;
    }
    renderedFrames++;
    if (!canvas.dataset.ready) canvas.dataset.ready = "true";
    canvas.dataset.renderedFrames = String(renderedFrames);

    ctx!.setTransform(scale, 0, 0, scale, 0, 0);
    ctx!.fillStyle = rgbCss(palette.bg);
    ctx!.fillRect(0, 0, width, height);

    const zoom = camera.zoom;
    ctx!.setTransform(scale * zoom, 0, 0, scale * zoom, scale * camera.offsetX * zoom, scale * camera.offsetY * zoom);
    drawGrid(width, height);

    const connectedPins = new Set<number>();
    for (const link of links.values()) {
      connectedPins.add(link.source);
      connectedPins.add(link.target);
    }
    for (const link of links.values()) drawLink(link);
    if (drag?.kind === "link") drawLinkPreview(drag);
    const hoveredId = lastHover ? hitNodeAt(lastHover)?.id : undefined;
    for (const node of nodes.values()) drawNode(node, connectedPins, hoveredId);
    ctx!.setTransform(1, 0, 0, 1, 0, 0);
  }

  function drawGrid(width: number, height: number): void {
    const tl = screenToWorld(camera, { x: 0, y: 0 });
    const br = screenToWorld(camera, { x: width, y: height });
    const spacing = 24;
    ctx!.fillStyle = rgbCss(palette.grid, palette.light ? 0.22 : 0.16);
    for (let x = Math.floor(tl.x / spacing) * spacing; x <= br.x; x += spacing) {
      for (let y = Math.floor(tl.y / spacing) * spacing; y <= br.y; y += spacing) {
        ctx!.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
      }
    }
  }

  function drawLink(link: LinkData): void {
    const sourcePin = pins.get(link.source);
    const targetPin = pins.get(link.target);
    if (!sourcePin || !targetPin) return;
    const a = pinPoint(sourcePin);
    const b = pinPoint(targetPin);
    if (!a || !b) return;
    const isSelected = selected.link === link.id;
    ctx!.save();
    if (link.active) {
      ctx!.strokeStyle = rgbCss([1, 0.76, 0.43]);
      ctx!.lineWidth = 3.8;
    } else if (isSelected) {
      ctx!.strokeStyle = rgbCss(palette.accent);
      ctx!.lineWidth = 3.4;
    } else if (link.kind === 0) {
      ctx!.strokeStyle = rgbCss(palette.light ? [0.35, 0.35, 0.38] : [0.95, 0.95, 0.95]);
      ctx!.lineWidth = 2.8;
    } else {
      ctx!.strokeStyle = rgbCss(pinColorRgb(link.kind));
      ctx!.lineWidth = 1.5;
    }
    drawLinkPath(a, b);
    ctx!.stroke();
    ctx!.restore();
  }

  function drawLinkPreview(current: Drag & { kind: "link" }): void {
    const fromPin = pins.get(current.from);
    if (!fromPin) return;
    const a = pinPoint(fromPin);
    if (!a) return;
    const hoverPin = current.hoverPin ? pins.get(current.hoverPin) : undefined;
    const b = (hoverPin && pinPoint(hoverPin)) || current.current;
    ctx!.save();
    ctx!.strokeStyle = current.hoverPin
      ? current.valid
        ? "rgb(198,185,225)"
        : "rgb(229,107,130)"
      : rgbCss(palette.accent);
    ctx!.lineWidth = 2.5;
    drawLinkPath(a, b);
    ctx!.stroke();
    ctx!.restore();
  }

  function hitNodeAt(world: Point): NodeData | undefined {
    const rects: HitRect[] = [];
    for (const node of nodes.values()) {
      const rect = nodeRect(node);
      rects.push({ id: node.id, x: rect.x, y: rect.y, width: rect.width, height: rect.height });
    }
    const hit = hitNodeIn(rects, world);
    return hit ? nodes.get(hit.id) : undefined;
  }

  function hitPinAt(world: Point): PinData | undefined {
    const tolerance = Math.min(40, Math.max(12, 12 / camera.zoom));
    let best: PinData | undefined;
    let bestDistance = tolerance;
    for (const pin of pins.values()) {
      const center = pinPoint(pin);
      if (!center) continue;
      const distance = Math.hypot(center.x - world.x, center.y - world.y);
      if (distance <= bestDistance) {
        best = pin;
        bestDistance = distance;
      }
    }
    return best;
  }

  function hitLinkAt(world: Point): LinkData | undefined {
    const tolerance = Math.min(24, Math.max(6, 7 / camera.zoom));
    let best: LinkData | undefined;
    let bestDistance = tolerance;
    for (const link of links.values()) {
      const sourcePin = pins.get(link.source);
      const targetPin = pins.get(link.target);
      if (!sourcePin || !targetPin) continue;
      const a = pinPoint(sourcePin);
      const b = pinPoint(targetPin);
      if (!a || !b) continue;
      const distance = distanceToLink(a, b, world);
      if (distance <= bestDistance) {
        best = link;
        bestDistance = distance;
      }
    }
    return best;
  }

  function hoveredNodeId(): number {
    return lastHover ? (hitNodeAt(lastHover)?.id ?? 0) : 0;
  }

  function hoveredLinkId(): number {
    if (!lastHover || hitNodeAt(lastHover)) return 0;
    return hitLinkAt(lastHover)?.id ?? 0;
  }

  function screenPoint(event: MouseEvent): Point {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.x, y: event.clientY - rect.y };
  }

  function worldPoint(event: MouseEvent): Point {
    return screenToWorld(camera, screenPoint(event));
  }

  const send: Renderer["send"] = (name, ...args) => {
    switch (name) {
      case "node": {
        const [id, title, detail, annotation, appearance, x, y] = args as [number, string, string, string, string, number, number];
        nodes.set(Number(id), {
          id: Number(id),
          title: String(title ?? ""),
          detail: String(detail ?? ""),
          annotation: String(annotation ?? ""),
          appearance: String(appearance ?? ""),
          x: Number(x),
          y: Number(y),
          state: 0,
          status: "",
          warn: args[7] === 1,
        });
        break;
      }
      case "pin": {
        const [nodeId, id, kind, input, row, label] = args as [number, number, number, number, number, string];
        upsertPin({
          id: Number(id),
          nodeId: Number(nodeId),
          kind: Number(kind),
          input: Number(input) !== 0,
          row: Number(row),
          label: String(label ?? ""),
        });
        break;
      }
      case "link": {
        const [id, source, target, kind] = args as [number, number, number, number];
        links.set(Number(id), { id: Number(id), source: Number(source), target: Number(target), kind: Number(kind), active: false });
        break;
      }
      case "clear_graph":
        nodes.clear();
        pins.clear();
        pinsByNode.clear();
        links.clear();
        selected = { node: 0, link: 0 };
        break;
      case "delete_node": {
        const id = Number(args[0]);
        const removedPins = new Set(dropNodePins(id).map((pin) => pin.id));
        nodes.delete(id);
        for (const pinId of removedPins) pins.delete(pinId);
        for (const link of [...links.values()]) {
          if (removedPins.has(link.source) || removedPins.has(link.target)) links.delete(link.id);
        }
        if (selected.node === id) selected.node = 0;
        break;
      }
      case "delete_link": {
        const id = Number(args[0]);
        links.delete(id);
        if (selected.link === id) selected.link = 0;
        break;
      }
      case "select": {
        const id = Number(args[0]);
        selected = Number(args[1]) !== 0 ? { node: 0, link: id } : { node: id, link: 0 };
        break;
      }
      case "node_state": {
        const node = nodes.get(Number(args[0]));
        if (node) {
          node.state = Number(args[1]);
          node.status = String(args[2] ?? "");
        }
        break;
      }
      case "link_state": {
        const link = links.get(Number(args[0]));
        if (link) {
          link.active = Number(args[1]) !== 0;
          if (link.active) pulseUntil = view.performance.now() + 300;
        }
        break;
      }
      case "fit":
        needsFit = true;
        break;
      case "reveal_node":
        revealSelection();
        break;
      default:
        break;
    }
    requestDraw();
  };

  const get: Renderer["get"] = (name, ...args) => {
    switch (name) {
      case "hovered_node":
        return hoveredNodeId();
      case "hovered_link":
        return hoveredLinkId();
      case "selected_node":
        return selected.node;
      case "selected_link":
        return selected.link;
      case "node_x":
        return nodes.get(Number(args[0]))?.x ?? 0;
      case "node_y":
        return nodes.get(Number(args[0]))?.y ?? 0;
      case "canvas_x":
        return screenToWorld(camera, { x: Number(args[0]), y: Number(args[1]) }).x;
      case "canvas_y":
        return screenToWorld(camera, { x: Number(args[0]), y: Number(args[1]) }).y;
      default:
        return 0;
    }
  };

  const listen = { signal };
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      if (event.button > 2) return;
      canvas.focus();
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Sin captura el arrastre sigue con los eventos sobre el canvas.
      }
      const world = worldPoint(event);
      lastHover = world;
      if (event.button === 1) {
        const point = screenPoint(event);
        drag = { kind: "pan", startX: point.x, startY: point.y, offsetX: camera.offsetX, offsetY: camera.offsetY };
        return;
      }
      if (event.button !== 0) return;
      const pin = hitPinAt(world);
      if (pin) {
        drag = { kind: "link", from: pin.id, current: world, hoverPin: 0, valid: false };
        requestDraw();
        return;
      }
      const link = hitLinkAt(world);
      if (link) {
        selected = { node: 0, link: link.id };
        const point = screenPoint(event);
        drag = { kind: "pan", startX: point.x, startY: point.y, offsetX: camera.offsetX, offsetY: camera.offsetY };
        requestDraw();
        return;
      }
      const node = hitNodeAt(world);
      if (node) {
        selected = { node: node.id, link: 0 };
        drag = { kind: "node", id: node.id, dx: world.x - node.x, dy: world.y - node.y };
      } else {
        selected = { node: 0, link: 0 };
        const point = screenPoint(event);
        drag = { kind: "pan", startX: point.x, startY: point.y, offsetX: camera.offsetX, offsetY: camera.offsetY };
      }
      requestDraw();
    },
    listen,
  );

  canvas.addEventListener(
    "pointermove",
    (event) => {
      const world = worldPoint(event);
      lastHover = world;
      if (!drag) {
        canvas.dataset.cursor = hitPinAt(world) ? "crosshair" : hitNodeAt(world) ? "move" : hitLinkAt(world) ? "pointer" : "grab";
        requestDraw();
        return;
      }
      if (drag.kind === "node") {
        const node = nodes.get(drag.id);
        if (node) {
          node.x = world.x - drag.dx;
          node.y = world.y - drag.dy;
        }
      } else if (drag.kind === "pan") {
        const point = screenPoint(event);
        camera = {
          ...camera,
          offsetX: drag.offsetX + (point.x - drag.startX) / camera.zoom,
          offsetY: drag.offsetY + (point.y - drag.startY) / camera.zoom,
        };
      } else if (drag.kind === "link") {
        drag.current = world;
        const pin = hitPinAt(world);
        const pinId = pin && pin.id !== drag.from ? pin.id : 0;
        if (pinId !== drag.hoverPin) {
          drag.hoverPin = pinId;
          drag.valid = pinId !== 0 && callbacks.validate(drag.from, pinId);
        }
        canvas.dataset.cursor = "crosshair";
      }
      requestDraw();
    },
    listen,
  );

  const finishPointer = (event: MouseEvent) => {
    const world = worldPoint(event);
    lastHover = world;
    if (drag?.kind === "link" && event.button === 0) {
      const pin = hitPinAt(world);
      if (pin && pin.id !== drag.from) {
        const valid = drag.hoverPin === pin.id ? drag.valid : callbacks.validate(drag.from, pin.id);
        if (valid) {
          const pending: [number, number] = [drag.from, pin.id];
          drag = undefined;
          callbacks.submit(...pending);
          callbacks.settled();
          requestDraw();
          return;
        }
      }
    }
    drag = undefined;
    if (event.button === 0) callbacks.settled();
    requestDraw();
  };
  canvas.addEventListener("pointerup", finishPointer, listen);
  canvas.addEventListener(
    "pointercancel",
    (event) => {
      drag = undefined;
      if (event.button === 0) callbacks.settled();
      requestDraw();
    },
    listen,
  );

  canvas.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      const scale = event.deltaMode === 1 ? 0.08 : 0.0012;
      camera = zoomAt(camera, screenPoint(event), Math.exp(-event.deltaY * scale));
      requestDraw();
    },
    { passive: false, signal },
  );

  canvas.addEventListener(
    "contextmenu",
    (event) => {
      event.preventDefault();
      const world = worldPoint(event);
      lastHover = world;
      callbacks.contextMenu(event, world.x, world.y);
    },
    listen,
  );

  signal.throwIfAborted();
  applyTheme();
  const resize = new ResizeObserver(() => requestDraw());
  resize.observe(canvas);
  signal.addEventListener(
    "abort",
    () => {
      if (frame) view.cancelAnimationFrame(frame);
      frame = 0;
      resize.disconnect();
    },
    { once: true },
  );
  requestDraw();
  return { send, get, theme: applyTheme };
}
