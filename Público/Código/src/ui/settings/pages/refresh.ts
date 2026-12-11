/**
 * Refresco de una página de Ajustes tras un cambio externo (P187).
 *
 * En Obsidian 1.15.1 `display()` repinta a partir de `settingItems` en caché y
 * reutiliza el estado anterior; solo `update()` vuelve a pedir las definiciones.
 */
export function refreshSettingsPage(tab: { update(): void }): void {
  try {
    tab.update();
  } catch {
    /* La pestaña pudo cerrarse mientras se instalaba el plugin. */
  }
}
