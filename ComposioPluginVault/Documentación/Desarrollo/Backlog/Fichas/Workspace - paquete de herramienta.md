---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 250
creado: 2026-12-08
cerrado: 2026-12-08
version: 0.5.21
depende_de:
  - "[[Work page - elementos de página insertables]]"
  - "[[Extensión .workflow para workflows]]"
  - "[[Work page - página de herramienta con workflows]]"
propuesta: P22
origen: Comparación workpage dual 2026-12-08
cssclasses:
  - backlog
---

# Workspace: paquete de herramienta

> [!note] Cierre 2026-12-08
> Contrato entregado: raíz `Workspaces/`, *family* opcional, `workspace.json`, etiquetas en el tree (`workspaces` / `family` / `workspace`), comando **Crear workspace…**, Base `.base` nativa. En 0.5.21 el ejemplo mínimo fue `Workspaces/Ejemplo/`; el canónico actual es [[Workspaces/GitHub/Repositories List/Flujo.workflow|Repositories List]] (0.5.26).
>
> Seguimiento: [[Workspace - activación y creación desde el árbol]] (Hecho 0.5.23) · [[Workspace - contenido progresivo desde el árbol]] (Hecho 0.5.24) · [[Workspace - ejemplo GitHub Repositories List]] (Hecho 0.5.26).

## Contexto / Problema

> [!info] Situación
> Había paquetes bajo `Workflows/` sin marca. Ahora la identidad es ruta + manifiesto.

## Por qué importa

> [!warning] Impacto
> Delimita workspace vs family vs carpeta normal.

## Propuesta

> [!tip] Qué quedó
> - Layout plano o con family (1 nivel)
> - Manifiesto `workspace.json`
> - Etiquetas en explorador; creación por comando
> - Ejemplo mínimo en vault (entonces `Ejemplo/`; hoy Repositories List)

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Contrato documentado y aplicado
> - [x] Locator / publicación solo con manifiesto
> - [x] Etiquetas tree + comando crear
> - [x] Ejemplo mínimo en vault
> - [x] Tests y releases 0.5.19–0.5.21
> - [x] Sin JS/TS en documentos del workspace

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Contrato + migración + tree + crear
> - [x] Limpiar ejemplos GitHub antiguos; dejar `Ejemplo`
> - [x] Abrir ítem de activación/creación en árbol

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian (etiquetas / estructura)
> - [x] Docs / changelog
> - [x] Family no ejecuta; solo manifiesto publica

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspace - activación y creación desde el árbol]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]
>
> Ejemplo canónico: [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]]

## Implementación

> [!example]- Cerrado 2026-12-08 · 0.5.21
>
> ### Resumen
> Workspaces con manifiesto, tree labels, comando crear, ejemplo mínimo. UX de activación y «+» en el árbol → ficha siguiente.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.21
