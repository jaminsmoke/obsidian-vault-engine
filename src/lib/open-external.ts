interface ElectronShell {
  openExternal?: (url: string) => Promise<unknown>;
}

/**
 * Abre un enlace en el navegador del sistema.
 *
 * `window.open` desde el renderer de Obsidian se trata como ventana emergente y
 * el navegador interno la bloquea, así que el Connect Link nunca llegaba a verse.
 */
export function openInBrowser(url: string): void {
  const electron = (
    window as unknown as { require?: (id: string) => { shell?: ElectronShell } | undefined }
  ).require?.("electron");
  const open = electron?.shell?.openExternal;
  if (open) {
    void open(url);
    return;
  }
  window.open(url, "_blank");
}
