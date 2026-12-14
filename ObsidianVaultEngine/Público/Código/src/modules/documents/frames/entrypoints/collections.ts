import { BaseFrame } from "../base/base";
import { t } from "../../../../core/i18n";

/** Bloques de lectura `list` y `table`. */
export class CollectionsFrame extends BaseFrame {
  protected async render(): Promise<void> {
    const { root, header, plain } = this.setupRoot();
    if (this.renderConfigError(root)) return;

    if (!this.config.tool) {
      root.createDiv({
        text: t("block.noTool"),
        cls: "ve-block-error",
      });
      return;
    }

    const supported = ["list", "table", "chart", "timeline"];
    if (!supported.includes(this.config.type ?? "value")) {
      root.createDiv({
        text: t("block.unsupportedType"),
        cls: "ve-block-error",
      });
      return;
    }

    const load = (force: boolean): void => {
      void this.loadList(force);
    };
    this.createRefreshButton(
      header,
      this.config.type === "table"
        ? t("block.refreshTable")
        : this.config.type === "chart"
          ? t("block.refreshChart")
          : this.config.type === "timeline"
            ? t("block.refreshTimeline")
            : t("block.refreshList"),
      () => load(true),
    );
    this.createValueStatus(plain);
    if (!this.autoLoadAllowed()) {
      this.renderManualLoadGate(() => {
        load(true);
        this.scheduleRefresh(() => load(true));
      });
      return;
    }
    await this.loadList(false);
    this.scheduleRefresh(() => load(true));
  }
}
