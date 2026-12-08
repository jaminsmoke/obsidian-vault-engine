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
      const load = (force: boolean): void => {
        void this.loadFields(force);
      };
      this.createRefreshButton(header, "Refrescar valores", () => load(true));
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
        text: "Tipo de bloque no soportado. Usa `value`, `fields`, `list`, `table`, `button`, `actions` o `form`.",
        cls: "composio-block-error",
      });
      return;
    }

    const load = (force: boolean): void => {
      void this.loadValue(force);
    };
    this.createRefreshButton(header, "Refrescar valor", () => load(true));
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
