import { Component, MarkdownRenderer, type App } from "obsidian";
import { errorMessage } from "../../../../../core/runtime/errors";
import { WORKSPACES_ROOT } from "../../../packages/manifest/format";

/** Reabre la vista nativa cuando se publica una generación de archivos nueva. */
export class WorkflowBaseEmbed extends Component {
  private rendered?: Component;
  private reference?: string;
  private revision?: string;

  constructor(
    private readonly app: App,
    private readonly host: HTMLElement,
    private readonly sourcePath: string,
    private readonly base: string,
  ) { super(); }

  show(canvas: string | undefined, publishedAt?: string): void {
    if (!canvas) return;
    const folder = canvas.slice(0, canvas.lastIndexOf("/") + 1);
    // Ruta absoluta solo bajo Workspaces/; el prefijo legado Workflows/ ya no cuenta.
    const reference = this.base.startsWith(`${WORKSPACES_ROOT}/`)
      ? this.base
      : folder + this.base;
    if (this.reference === reference && (!publishedAt || this.revision === publishedAt)) return;
    // Obsidian mantiene viva la copia oculta del otro modo (editor o lectura). Esa copia no
    // puede cargar una Base y se quedaría en «cargando» para siempre, así que se omite.
    if (!this.host.isConnected || this.host.offsetParent === null) return;
    this.reference = reference;
    this.revision = publishedAt;
    if (this.rendered) this.removeChild(this.rendered);
    const component = this.addChild(new Component());
    this.rendered = component;
    this.host.empty();
    const content = this.host.createDiv();
    void MarkdownRenderer.render(this.app, `![[${reference}]]`, content, this.sourcePath, component)
      .catch((error: unknown) => {
        if (this.rendered === component) content.setText(errorMessage(error));
      });
  }
}
