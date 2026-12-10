import type { ComposioExecutionResult, ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import { chartSeries, formatScalar } from "../shared/helpers";
import { executionErrorMessage, isExecutionFailed } from "../shared/types";
import type { BaseComposioFrame } from "../base/base";

export type ChartPointLike = { label: string; value: number };

/** Puntos `x,y` de una polilínea normalizada (viewBox 100×30). */
export function lineCoordinates(points: ChartPointLike[]): string {
  const max = Math.max(...points.map((point) => point.value));
  const min = Math.min(...points.map((point) => point.value));
  const range = max - min || 1;
  const step = points.length > 1 ? 100 / (points.length - 1) : 0;
  return points
    .map((point, index) => {
      const x = index * step;
      const y = 28 - ((point.value - min) / range) * 26;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

/** Altura relativa de una barra, en porcentaje. */
export function barPercent(value: number, max: number): number {
  return max > 0 ? Math.max(0, (value / max) * 100) : 0;
}

export function renderChartData(
  this: BaseComposioFrame,
  tool: ComposioTool,
  result: ComposioExecutionResult,
  at: number,
): void {
  if (!this.valueEl) return;
  this.valueEl.empty();
  this.valueEl.removeClass("composio-block-error");

  if (isExecutionFailed(result)) {
    this.renderError(executionErrorMessage(result));
    return;
  }

  const data = result.data ?? result;
  const points = chartSeries(data, {
    path: this.config.path,
    labelPath: this.config.labelPath,
    labelTemplate: this.config.item,
    valuePath: this.config.valuePath,
    limit: this.config.limit,
  });
  if (points === null) {
    this.renderError(t("block.listNeedPathShort"));
    return;
  }
  if (points.length === 0) {
    this.valueEl.setText(this.config.empty ?? t("block.empty"));
  } else if (this.config.chartType === "line") {
    const coords = lineCoordinates(points);
    const svg = createSvg("svg");
    svg.setAttribute("viewBox", "0 0 100 30");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.addClass("composio-chart-line");
    const polyline = createSvg("polyline");
    polyline.setAttribute("points", coords);
    polyline.setAttribute("fill", "none");
    polyline.setAttribute("stroke", "currentColor");
    polyline.setAttribute("stroke-width", "1.5");
    svg.appendChild(polyline);
    this.valueEl.appendChild(svg);
    const labels = this.valueEl.createDiv({ cls: "composio-chart-labels" });
    labels.createSpan({ text: points[0]?.label ?? "" });
    labels.createSpan({ text: points[points.length - 1]?.label ?? "" });
  } else {
    const max = Math.max(...points.map((point) => point.value), 0);
    const chart = this.valueEl.createDiv({ cls: "composio-chart" });
    for (const point of points) {
      const pct = barPercent(point.value, max);
      const row = chart.createDiv({ cls: "composio-chart-row" });
      row.createSpan({ text: point.label, cls: "composio-chart-name" });
      const track = row.createSpan({ cls: "composio-chart-track" });
      track.createSpan({
        cls: "composio-chart-bar",
        attr: { style: `width:${pct.toFixed(1)}%` },
      });
      row.createSpan({
        text: formatScalar(point.value, {
          format: "number",
          decimals: this.config.decimals,
        }),
        cls: "composio-chart-num",
      });
    }
  }

  if (this.statusEl) {
    this.statusEl.setText(
      t("block.statusItems", { count: points.length, time: new Date(at).toLocaleTimeString("es-ES") }),
    );
  }
  if (this.config.id) this.plugin.setBlockValue(this.config.id, String(points.length));
  this.valueEl.title = t("block.titleItems", { tool: tool.slug, count: points.length });
}
