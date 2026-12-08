import { SearchComponent, setIcon } from "obsidian";
import type { ComposioTool } from "../../api/composio";
import { isWriteTool } from "../../blocks/helpers";
import { isSupported, isVerified, lookupEntry } from "../../lib/catalog";
import { functionalGroup, functionalGroupRank } from "../../lib/tool-groups";
import type { ComposioView } from "../panel";

export function renderTools(this: ComposioView, root: HTMLElement): void {
  if (!this.tools.length && !this.plugin.toolsLoaded) {
    const empty = root.createDiv({ cls: "composio-empty" });
    empty.createEl("p", {
      text: "Todo listo. Carga el catálogo de herramientas para empezar.",
    });
    const button = empty.createEl("button", { text: "Cargar herramientas", cls: "mod-cta" });
    button.onclick = () => void this.refresh();
    return;
  }

  const searchWrap = root.createDiv({ cls: "composio-search-wrap" });
  const search = new SearchComponent(searchWrap);
  search.setPlaceholder("Buscar herramienta o app…");
  search.setValue(this.search);
  search.onChange((value) => {
    this.search = value;
    this.paintTools();
  });
  this.listStatusEl = searchWrap.createDiv({ cls: "composio-list-status" });

  this.listEl = root.createDiv({ cls: "composio-tool-list" });
  this.paintTools();
}

export function paintTools(this: ComposioView): void {
  if (!this.listEl) return;
  this.listEl.empty();

  const query = this.search.trim().toLowerCase();
  const filtered = query
    ? this.tools.filter((tool) => {
        const text = [
          tool.slug,
          tool.name,
          tool.description,
          tool.toolkit?.slug,
          tool.toolkit?.name,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return text.includes(query);
      })
    : this.tools;

  if (filtered.length === 0) {
    this.listEl.createDiv({
      cls: "composio-empty-inline",
      text: query ? `Sin resultados para «${this.search.trim()}».` : "Sin herramientas.",
    });
    if (this.listStatusEl) this.listStatusEl.empty();
    return;
  }

  type AppGroup = { slug: string; name: string; total: number; tools: ComposioTool[] };
  const apps = new Map<string, AppGroup>();
  for (const tool of filtered) {
    const slug = tool.toolkit?.slug ?? "otros";
    const raw = tool.toolkit?.slug ?? "";
    const pretty = raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "Otros";
    const name = tool.toolkit?.name || pretty;
    const entry = apps.get(slug) ?? { slug, name, total: 0, tools: [] };
    entry.total += 1;
    entry.tools.push(tool);
    apps.set(slug, entry);
  }
  const ordered = [...apps.values()].sort(
    (a, b) => this.appRank(a.slug) - this.appRank(b.slug) || a.name.localeCompare(b.name),
  );

  for (const app of ordered) {
    const details = this.listEl.createEl("details", { cls: "composio-app-group" });
    details.open = query.length > 0 || !this.collapsedApps.has(app.slug);
    details.addEventListener("toggle", () => {
      if (query) return;
      if (details.open) this.collapsedApps.delete(app.slug);
      else this.collapsedApps.add(app.slug);
    });

    const summary = details.createEl("summary", { cls: "composio-app-summary" });
    const logo = app.tools[0]?.toolkit?.logo;
    if (logo) {
      const img = summary.createEl("img", { cls: "composio-app-logo" });
      img.src = logo;
      img.alt = "";
      img.referrerPolicy = "no-referrer";
      img.onerror = () => img.remove();
    }
    summary.createSpan({ text: app.name, cls: "composio-app-name" });
    const toolkit = this.toolkits.find((item) => item.slug === app.slug);
    if (toolkit && this.isConnected(toolkit)) {
      summary.createSpan({ cls: "composio-badge is-green", text: "Conectada" });
    }
    summary.createSpan({ text: String(app.total), cls: "composio-app-count" });

    const verified = app.tools.filter((tool) => isVerified(lookupEntry(this.catalog, tool)));
    const examples = app.tools.filter((tool) => {
      const entry = lookupEntry(this.catalog, tool);
      return isSupported(entry) && !isVerified(entry);
    });
    const unsupported = app.tools.filter((tool) => !isSupported(lookupEntry(this.catalog, tool)));
    this.renderToolKind(
      details,
      app.slug,
      "read",
      "Lectura",
      verified.filter((tool) => !isWriteTool(tool)),
      query,
    );
    this.renderToolKind(
      details,
      app.slug,
      "write",
      "Escritura",
      verified.filter((tool) => isWriteTool(tool)),
      query,
    );
    this.renderToolKind(details, app.slug, "examples", "Ejemplos documentados", examples, query);
    this.renderToolKind(details, app.slug, "unsupported", "Sin verificar", unsupported, query);
    if (verified.length === 0 && examples.length === 0) {
      details.createDiv({
        cls: "composio-hint",
        text: "Este toolkit aún no tiene fichas completadas: cuando las tenga aparecerán en Lectura y Escritura.",
      });
    }
  }

  if (!this.listStatusEl) return;
  this.listStatusEl.setText(
    query ? `${filtered.length} resultados` : `${filtered.length} herramientas`,
  );
}

export function appRank(this: ComposioView, slug: string): number {
  const toolkit = this.toolkits.find((item) => item.slug === slug);
  return toolkit && this.isConnected(toolkit) ? 0 : 1;
}

export function renderToolKind(
  this: ComposioView,
  parent: HTMLElement,
  appSlug: string,
  kind: "read" | "write" | "examples" | "unsupported",
  label: string,
  tools: ComposioTool[],
  query: string,
): void {
  if (!tools.length) return;
  const key = `${appSlug}:${kind}`;
  const details = parent.createEl("details", { cls: "composio-tool-subgroup" });
  details.open = query.length > 0 || this.expandedKinds.has(key);
  details.addEventListener("toggle", () => {
    if (query) return;
    if (details.open) this.expandedKinds.add(key);
    else this.expandedKinds.delete(key);
  });

  const summary = details.createEl("summary", { cls: "composio-tool-subgroup-summary" });
  summary.createSpan({ text: label });
  summary.createSpan({ text: String(tools.length), cls: "composio-tool-subgroup-count" });

  const groups = new Map<string, ComposioTool[]>();
  for (const tool of tools) {
    // La familia de la ficha manda: es la clasificación del catálogo y vale
    // para cualquier toolkit. La heurística por slug queda de respaldo.
    const groupLabel = lookupEntry(this.catalog, tool)?.familia || functionalGroup(tool);
    const list = groups.get(groupLabel) ?? [];
    list.push(tool);
    groups.set(groupLabel, list);
  }
  const ordered = [...groups.entries()].sort(
    (a, b) =>
      functionalGroupRank(a[0]) - functionalGroupRank(b[0]) || a[0].localeCompare(b[0]),
  );
  for (const [groupLabel, groupTools] of ordered) {
    this.renderFunctionalGroup(details, appSlug, kind, groupLabel, groupTools, query);
  }
}

export function renderFunctionalGroup(
  this: ComposioView,
  parent: HTMLElement,
  appSlug: string,
  kind: "read" | "write" | "examples" | "unsupported",
  label: string,
  tools: ComposioTool[],
  query: string,
): void {
  const key = `${appSlug}:${kind}:${label}`;
  const details = parent.createEl("details", { cls: "composio-function-group" });
  details.open = query.length > 0 || this.expandedFunctional.has(key);

  const summary = details.createEl("summary", { cls: "composio-function-summary" });
  summary.createSpan({ text: label });
  summary.createSpan({ text: String(tools.length), cls: "composio-function-count" });

  const body = details.createDiv({ cls: "composio-function-body" });
  const renderRows = (): void => {
    if (body.childElementCount > 0) return;
    for (const tool of tools) this.renderToolRow(body, tool);
  };
  if (details.open) renderRows();
  details.addEventListener("toggle", () => {
    if (details.open) renderRows();
    if (query) return;
    if (details.open) this.expandedFunctional.add(key);
    else this.expandedFunctional.delete(key);
  });
}

export function renderToolRow(this: ComposioView, parent: HTMLElement, tool: ComposioTool): void {
  const item = parent.createEl("button", { cls: "composio-tool-item" });
  const text = item.createDiv({ cls: "composio-tool-text" });
  text.createDiv({ text: tool.name || tool.slug, cls: "composio-tool-name" });
  const meta = [tool.toolkit?.name, tool.slug].filter(Boolean).join(" · ");
  text.createDiv({ text: meta, cls: "composio-tool-meta" });

  if (isWriteTool(tool)) {
    const flag = item.createSpan({ cls: "composio-tool-flag" });
    setIcon(flag, "pencil");
    flag.setAttribute("aria-label", "Acción de escritura");
    flag.setAttribute("title", "Acción de escritura");
  }
  const chevron = item.createSpan({ cls: "composio-tool-chevron" });
  setIcon(chevron, "chevron-right");

  item.onclick = () => {
    this.selectedSlug = tool.slug;
    this.detailOpen = true;
    void this.render();
  };
}
