/** Color del subtítulo de cabecera (P224). Unidades 0–1. */
export type RgbUnit = [number, number, number];

/** Texto oscuro suave en tema claro; blanco suave en tema oscuro. */
export function headerSubtitleRgb(light: boolean): RgbUnit {
  return light ? [0.14, 0.12, 0.18] : [0.94, 0.94, 0.94];
}

export function headerSubtitleAlpha(light: boolean): number {
  return light ? 0.92 : 0.78;
}

export function headerSubtitleCss(light: boolean): string {
  const [r, g, b] = headerSubtitleRgb(light);
  const channel = (value: number) => Math.round(value * 255);
  return `rgba(${channel(r)},${channel(g)},${channel(b)},${headerSubtitleAlpha(light)})`;
}

function channelLuminance(value: number): number {
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(rgb: RgbUnit): number {
  return (
    0.2126 * channelLuminance(rgb[0]) +
    0.7152 * channelLuminance(rgb[1]) +
    0.0722 * channelLuminance(rgb[2])
  );
}

export function contrastRatio(foreground: RgbUnit, background: RgbUnit): number {
  const light = Math.max(relativeLuminance(foreground), relativeLuminance(background));
  const dark = Math.min(relativeLuminance(foreground), relativeLuminance(background));
  return (light + 0.05) / (dark + 0.05);
}

/** Compone un color con alfa sobre un fondo opaco. */
export function compositeOver(foreground: RgbUnit, alpha: number, background: RgbUnit): RgbUnit {
  return [
    foreground[0] * alpha + background[0] * (1 - alpha),
    foreground[1] * alpha + background[1] * (1 - alpha),
    foreground[2] * alpha + background[2] * (1 - alpha),
  ];
}
