---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 280
creado: 2026-12-08
cerrado: 2026-12-08
version: 0.5.25
depende_de:
  - "[[Workspace - contenido progresivo desde el árbol]]"
  - "[[Work page - página de herramienta con workflows]]"
propuesta: P25
origen: Seguimiento «+» workspace 0.5.24
cssclasses:
  - backlog
---

# Workspace: crear work page desde el árbol

> [!note] Cierre 2026-12-08
> Entregado en **0.5.25**: chooser Workflow / Work page en el «+» del workspace; `.workpage` JSON mínimo; manifiesto solo si falta el primario; sin Base ni flujos colaterales.

## Contexto / Problema

> [!info] Situación previa
> El «+» del workspace solo creaba `.workflow`.

## Por qué importa

> [!warning] Impacto
> El árbol completa el paquete de herramienta (flujo + página) sin inventar datos.

## Propuesta

> [!tip] Qué quedó
> - Chooser en el «+» del workspace.
> - Work page = JSON mínimo (`title` + `workflows: []`).
> - `workspace.json` → `workpage` solo si no hay primario usable.
> - Comando de paleta análogo.

## Ideas cerradas

> [!question] Decisiones
> - Alta desde el árbol en **JSON** (no Markdown en blanco).
> - Primario único en el manifiesto; archivos extra sin reescribirlo.
> - Enlazar workflows desde la página vacía: fuera de esta entrega.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] «+» ofrece Workflow y Work page
> - [x] Crear `.workpage` mínimo y abrir; manifiesto solo si falta primario
> - [x] No se crean Base ni workflows colaterales
> - [x] Andamiaje documentado
> - [x] Tests
> - [ ] Probado en Obsidian (comunidad)
> - [x] Sin JS/TS en el vault

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Documento mínimo serializable
> - [x] Chooser + modal
> - [x] `createWorkspaceWorkpage`
> - [x] Docs, tests, release 0.5.25

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [ ] Probado en Obsidian
> - [x] Docs / changelog
> - [x] Work page nueva no arrastra Base ni flujos

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspace - contenido progresivo desde el árbol]] · [[Work page - página de herramienta con workflows]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]

## Implementación

> [!example]- Cierre 2026-12-08 · 0.5.25
>
> ### Resumen
> Chooser, `createWorkspaceWorkpage`, comando de paleta, tests y docs.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.25
>
> ### Pendiente / seguimiento
> Ejemplo real GitHub + outs → página: [[Workspace - ejemplo GitHub Repositories List]].
