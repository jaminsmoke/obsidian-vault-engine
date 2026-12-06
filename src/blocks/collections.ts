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

    this.createRefreshButton(
      header,
      this.config.type === "table"
        ? "Refrescar tabla"
        : this.config.type === "chart"
          ? "Refrescar gráfico"
          : this.config.type === "timeline"
            ? "Refrescar cronología"
            : "Refrescar lista",
      () => {
        void this.loadList(true);
      },
    );
    this.createValueStatus(plain);
    await this.loadList(false);
    this.scheduleRefresh(() => {
      void this.loadList(true);
    });
  }
}
