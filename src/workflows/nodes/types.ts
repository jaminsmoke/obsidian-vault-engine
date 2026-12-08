import type { ComposioColumn } from "../../blocks/types";

type NamedNode = { id: string; label?: string };

export type StartNode = NamedNode & { type: "start"; value?: unknown; workflow?: string };
export type ToolNode = NamedNode & {
  type: "tool";
  tool: string;
  account?: string;
  args: Record<string, unknown>;
  paginate?: { path: string; pageSize: number; maxPages: number };
};
export type ForNode = NamedNode & { type: "for"; path?: string };
export type IfNode = NamedNode & {
  type: "if";
  path?: string;
  op: "eq" | "neq" | "gt" | "gte" | "lt" | "lte" | "exists" | "older-than-days";
  value?: unknown;
};
export type PrintNode = NamedNode & {
  type: "print";
  format: "auto" | "text" | "json" | "list" | "table";
  item?: string;
  link?: string;
  columns: ComposioColumn[];
  sort?: { path: string; direction: "asc" | "desc"; as: "text" | "number" | "date" };
};
export type ReturnNode = NamedNode & { type: "return"; name: string; base?: Record<string, string> };
export type WorkflowNode = StartNode | ToolNode | ForNode | IfNode | PrintNode | ReturnNode;
