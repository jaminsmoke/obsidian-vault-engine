import type { SettingDefinitionRender } from "obsidian";
import { t } from "../../core/i18n";

/** Pinta las migas `Vault Engine › … › Página` (P234) dentro de `parent`. */
export function renderBreadcrumb(parent: HTMLElement, trail: readonly string[]): HTMLElement {
  const nav = parent.createEl("nav", {
    cls: "ve-breadcrumb",
    attr: { "aria-label": t("settings.breadcrumb.label") },
  });
  const steps = [t("settings.breadcrumb.root"), ...trail];
  steps.forEach((step, index) => {
    if (index > 0) nav.createSpan({ cls: "ve-breadcrumb-sep", text: "›", attr: { "aria-hidden": "true" } });
    const last = index === steps.length - 1;
    nav.createSpan({
      cls: last ? "ve-breadcrumb-step is-current" : "ve-breadcrumb-step",
      text: step,
      attr: last ? { "aria-current": "page" } : {},
    });
  });
  return nav;
}

/** Fila declarativa (no indexada en la búsqueda) con las migas de la página. */
export function breadcrumbItem(trail: readonly string[]): SettingDefinitionRender {
  return {
    id: "ve-breadcrumb",
    name: trail.join(" › "),
    searchable: false,
    render: (setting) => {
      setting.settingEl.empty();
      setting.settingEl.addClass("ve-breadcrumb-row");
      renderBreadcrumb(setting.settingEl, trail);
    },
  };
}
