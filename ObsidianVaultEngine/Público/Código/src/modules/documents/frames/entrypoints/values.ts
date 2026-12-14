import { t } from "../../../../core/i18n";
import { BaseFrame } from "../base/base";

/** Bloques de lectura `value` y `fields`. */
export class ValuesFrame extends BaseFrame {
  protected async render(): Promise<void> {
    const { root, header, plain } = this.setupRoot();
    if (this.renderConfigError(root)) return;

    if (!this.config.tool && this.config.type !== "actions") {
      root.createDiv({
        text: t("block.noTool"),
        cls: "ve-block-error",
      });
      return;
    }

    if (this.config.type === "fields") {
      const load = (force: boolean): void => {
        void this.loadFields(force);
      };
      this.createRefreshButton(header, t("block.refreshValues"), () => load(true));
      this.createValueStatus(plain);
      if (!this.autoLoadAllowed()) {
        this.renderManualLoadGate(() => {
          load(true);
          this.scheduleRefresh(() => load(true));
        });
        return;
      }
      await this.loadFields(false);
      this.scheduleRefresh(() => load(true));
      return;
    }

    if (this.config.type !== "value") {
      root.createDiv({
        text: t("block.unsupportedTypeValues"),
        cls: "ve-block-error",
      });
      return;
    }

    const load = (force: boolean): void => {
      void this.loadValue(force);
    };
    this.createRefreshButton(header, t("block.refreshValue"), () => load(true));
    this.createValueStatus(plain);
    if (!this.autoLoadAllowed()) {
      this.renderManualLoadGate(() => {
        load(true);
        this.scheduleRefresh(() => load(true));
      });
      return;
    }
    await this.loadValue(false);
    this.scheduleRefresh(() => load(true));
  }
}
