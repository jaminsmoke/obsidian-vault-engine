import { t } from "../../../../core/i18n";
import { mountBehindActionGate } from "../shared/action-gate";
import { BaseFrame } from "../base/base";

/** Bloques de interacción `button`, `actions` y `form`. */
export class ActionsFrame extends BaseFrame {
  protected async render(): Promise<void> {
    const { root, plain } = this.setupRoot();
    if (this.renderConfigError(root)) return;

    const mount = async (): Promise<void> => {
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
    };

    await mountBehindActionGate(
      {
        autoLoadAllowed: () => this.autoLoadAllowed(),
        createValueStatus: (isPlain) => this.createValueStatus(isPlain),
        renderManualLoadGate: (onLoad) => this.renderManualLoadGate(onLoad),
      },
      plain,
      mount,
      () => {
        this.valueEl?.empty();
        this.statusEl?.setText("");
      },
    );
  }
}
