import { describeEvent, eventPayloadSummary } from "../nodes/event-presentation";
import type { EventNode } from "../nodes/types";

function customTitle(node: EventNode): string | undefined {
  return node.label?.replace(/\s+/g, " ").trim() || undefined;
}

export function eventHeader(node: EventNode) {
  const { subtype, icon, legacy } = describeEvent(node);
  const title = customTitle(node) ?? subtype;
  const context = legacy ? undefined : eventPayloadSummary(node);
  const detail = [title !== subtype && subtype, context]
    .filter((part) => part && part !== title).join(" · ");
  const annotation = [legacy, node.name].filter((part) => part && part !== title).join(" · ");
  return { title, detail, annotation, appearance: icon };
}

export function eventRunOptions(events: EventNode[]): Array<[string, string]> {
  const counts = new Map<string, number>();
  const entries = events.map((node) => {
    const { subtype, legacy } = describeEvent(node);
    const title = customTitle(node) ?? node.id;
    const trigger = [subtype, legacy].filter(Boolean).join(" · ");
    const key = JSON.stringify([trigger, title]);
    counts.set(key, (counts.get(key) ?? 0) + 1);
    return { id: node.id, title, trigger, key };
  });
  return entries.map(({ id, title, trigger, key }) => {
    const duplicate = (counts.get(key) ?? 0) > 1;
    const label = duplicate ? `${trigger} · ${id} — ${title}` : `${trigger} · ${title}`;
    return [id, label];
  });
}
