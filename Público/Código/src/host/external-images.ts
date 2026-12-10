import { t } from "../core/i18n";
import {
  canLoadExternalImage,
  imageHostFromUrl,
  parseImageHosts,
} from "../core/security/policy/safe-mode";
import type ComposioToolsPlugin from "../main";

/** Añade un host a la lista blanca de imágenes externas. */
export async function allowImageHost(this: ComposioToolsPlugin, host: string): Promise<void> {
  const parsed = parseImageHosts(host);
  if (parsed.length === 0) return;
  const next = [...this.settings.dominiosImagenPermitidos];
  for (const item of parsed) {
    if (!next.some((existing) => existing.toLowerCase() === item)) next.push(item);
  }
  this.settings.dominiosImagenPermitidos = next;
  await this.saveSettings();
}

/**
 * Monta una imagen externa o un marcador si el modo seguro no permite el host.
 */
export function mountExternalImage(
  this: ComposioToolsPlugin,
  parent: HTMLElement,
  src: string,
  alt: string,
  cssClass: string,
  size?: { width?: string; height?: string },
): void {
  if (canLoadExternalImage(src, this.settings)) {
    const img = parent.createEl("img", { cls: cssClass });
    img.src = src;
    img.alt = alt;
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    const props: Record<string, string> = {};
    const width = Number(size?.width);
    const height = Number(size?.height);
    if (Number.isFinite(width) && width > 0) props.width = `${width}px`;
    if (Number.isFinite(height) && height > 0) props.height = `${height}px`;
    if (Object.keys(props).length > 0) props.maxHeight = "none";
    if (Object.keys(props).length > 0) img.setCssProps(props);
    return;
  }
  const host = imageHostFromUrl(src) ?? t("main.unknownHost");
  const gate = parent.createDiv({ cls: "composio-safe-gate" });
  gate.createDiv({
    text: t("main.imageBlocked", { host }),
    cls: "composio-safe-gate-text",
  });
  const button = gate.createEl("button", {
    text: t("main.allowHost", { host }),
    cls: "mod-cta",
  });
  button.onclick = () => {
    void (async () => {
      await this.allowImageHost(host);
      parent.empty();
      this.mountExternalImage(parent, src, alt, cssClass, size);
    })();
  };
}
