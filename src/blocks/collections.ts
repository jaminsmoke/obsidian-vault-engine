import { BaseComposioBlock } from "./base";

/** Bloques de lectura `list` y `table`. */
export class CollectionsBlock extends BaseComposioBlock {
  protected async render(): Promise<void> {
    const { root, header, plain } = this.setupRoot();

    if (!this.config.tool) {
      root.createDiv({
        text: "Bloque composio sin `tool`.",
        cls: "composio-block-error",
      });
      return;
    }

    const supported = ["list", "table", "chart", "timeline"];
    if (!supported.includes(this.config.type ?? "value")) {
      root.createDiv({
        text: "Tipo de bloque no soportado. Usa `list`, `table`, `chart` o `timeline`.",
        cls: "composio-block-error",
      });
      return;
    }

    const load = (force: boolean): void => {
      void this.loadList(force);
    };
    this.createRefreshButton(
      header,
      this.config.type === "table"
        ? "Refrescar tabla"
        : this.config.type === "chart"
          ? "Refrescar gráfico"
          : this.config.type === "timeline"
            ? "Refrescar cronología"
            : "Refrescar lista",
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
