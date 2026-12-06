import { BaseComposioBlock } from "./base";

/** Bloques de lectura `value` y `fields`. */
export class ValuesBlock extends BaseComposioBlock {
  protected async render(): Promise<void> {
    const { root, header, plain } = this.setupRoot();

    if (!this.config.tool && this.config.type !== "actions") {
      root.createDiv({
        text: "Bloque composio sin `tool`.",
        cls: "composio-block-error",
      });
      return;
    }

    if (this.config.type === "fields") {
      this.createRefreshButton(header, "Refrescar valores", () => {
        void this.loadFields(true);
      });
      this.createValueStatus(plain);
      await this.loadFields(false);
      this.scheduleRefresh(() => {
        void this.loadFields(true);
      });
      return;
    }

    if (this.config.type !== "value") {
      root.createDiv({
        text: "Tipo de bloque no soportado. Usa `value`, `fields`, `list`, `table`, `button`, `actions` o `form`.",
        cls: "composio-block-error",
      });
      return;
    }

    this.createRefreshButton(header, "Refrescar valor", () => {
      void this.loadValue(true);
    });
    this.createValueStatus(plain);
    await this.loadValue(false);
    this.scheduleRefresh(() => {
      void this.loadValue(true);
    });
  }
}
