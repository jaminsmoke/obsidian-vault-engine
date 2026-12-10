import { isRecord } from "../../../../core/data/guards";
import type { Point } from "./native";

type Size = { width: number; height: number };
type Box = Point & Size;
export type NodePlacement = { at: Point; avoidOverlap?: true };

function isBox(node: unknown): node is Box {
  return isRecord(node) && node.type !== "group"
    && [node.x, node.y, node.width, node.height].every((n) => typeof n === "number" && Number.isFinite(n));
}

export function placeInCanvas(placement: NodePlacement, size: Size, data: unknown): Point {
  const { at, avoidOverlap } = placement;
  if (!avoidOverlap || !isRecord(data) || !Array.isArray(data.nodes)) return at;
  const boxes = (data.nodes as unknown[]).filter(isBox);
  const gap = 24;
  const free = (point: Point) => boxes.every((box) =>
    point.x + size.width + gap <= box.x || box.x + box.width + gap <= point.x
    || point.y + size.height + gap <= box.y || box.y + box.height + gap <= point.y);
  if (free(at)) return at;
  const steps = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [-1, -1], [1, -1]];
  for (let distance = 1; distance <= 8; distance++) {
    for (const [dx, dy] of steps) {
      const point = {
        x: at.x + dx * distance * (size.width + gap),
        y: at.y + dy * distance * (size.height + gap),
      };
      if (free(point)) return point;
    }
  }
  return { x: Math.max(at.x, ...boxes.map((box) => box.x + box.width + gap)), y: at.y };
}
