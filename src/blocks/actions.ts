import { BaseComposioBlock } from "./base";

/** Bloques de interacción `button`, `actions` y `form`. */
export class ActionsBlock extends BaseComposioBlock {
  protected async render(): Promise<void> {
    const { root } = this.setupRoot();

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
      text: "Tipo de bloque no soportado. Usa `button`, `actions` o `form`.",
      cls: "composio-block-error",
    });
  }
}
