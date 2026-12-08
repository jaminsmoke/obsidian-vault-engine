import type { ComposioExecutionResult, ComposioTool } from "../../api/composio";
import type { BaseComposioBlock } from "../base";

export function renderCollection(
  this: BaseComposioBlock,
  tool: ComposioTool,
  result: ComposioExecutionResult,
  at: number,
  rawOverride?: unknown,
  pagesLoaded = 1,
): void {
  if (this.config.type === "table") {
    this.renderTableData(tool, result, at, rawOverride, pagesLoaded);
  } else if (this.config.type === "chart") {
    this.renderChartData(tool, result, at);
  } else if (this.config.type === "timeline") {
    this.renderTimelineData(tool, result, at);
  } else {
    this.renderListData(tool, result, at, rawOverride, pagesLoaded);
  }
}
