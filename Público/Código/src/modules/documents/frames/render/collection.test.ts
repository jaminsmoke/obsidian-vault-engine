import { describe, expect, mock, test } from "bun:test";
import type { ComposioExecutionResult, ComposioTool } from "../../../../integrations/others/composio/client";
import type { BaseComposioFrame } from "../base/base";
import { renderCollection } from "./collection";

const tool = { slug: "GMAIL_GET" } as ComposioTool;
const result: ComposioExecutionResult = { data: [] };

function fakeFrame(type: BaseComposioFrame["config"]["type"]) {
  const renderTableData = mock(() => {});
  const renderChartData = mock(() => {});
  const renderTimelineData = mock(() => {});
  const renderListData = mock(() => {});
  const frame = {
    config: { type },
    renderTableData,
    renderChartData,
    renderTimelineData,
    renderListData,
  } as unknown as BaseComposioFrame;
  return { frame, renderTableData, renderChartData, renderTimelineData, renderListData };
}

describe("renderCollection", () => {
  test("table va a la tabla con páginas y datos crudos", () => {
    const spies = fakeFrame("table");
    renderCollection.call(spies.frame, tool, result, 123, { raw: true }, 3);
    expect(spies.renderTableData).toHaveBeenCalledWith(tool, result, 123, { raw: true }, 3);
    expect(spies.renderListData).not.toHaveBeenCalled();
  });

  test("chart va al gráfico", () => {
    const spies = fakeFrame("chart");
    renderCollection.call(spies.frame, tool, result, 123);
    expect(spies.renderChartData).toHaveBeenCalledWith(tool, result, 123);
  });

  test("timeline va a la línea de tiempo", () => {
    const spies = fakeFrame("timeline");
    renderCollection.call(spies.frame, tool, result, 123);
    expect(spies.renderTimelineData).toHaveBeenCalledWith(tool, result, 123);
  });

  test("cualquier otro tipo cae a la lista", () => {
    const spies = fakeFrame("list");
    renderCollection.call(spies.frame, tool, result, 123, { raw: true }, 2);
    expect(spies.renderListData).toHaveBeenCalledWith(tool, result, 123, { raw: true }, 2);
    expect(spies.renderTableData).not.toHaveBeenCalled();
  });
});
