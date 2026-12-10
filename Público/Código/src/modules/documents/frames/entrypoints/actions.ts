import { t } from "../../../../core/i18n";
import { BaseFrame } from "../base/base";

/** Bloques de interacción `button`, `actions` y `form`. */
export class ActionsFrame extends BaseFrame {
  protected async render(): Promise<void> {
    const { root } = this.setupRoot();
    if (this.renderConfigError(root)) return;

    if (this.config.type === "button") {
      await this.renderButton(root);
      return;
    }
    if (this.config.type === "actions") {
      await this.renderActions(root);
      return;
    }
    if (this.config.type === "form") {
      await this.renderForm(root);
      return;
    }

    root.createDiv({
      text: t("block.unsupportedTypeActions"),
      cls: "ve-block-error",
    });
  }
}
