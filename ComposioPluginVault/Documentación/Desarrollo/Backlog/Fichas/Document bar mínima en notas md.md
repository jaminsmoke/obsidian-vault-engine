---
estado: Hecho
prioridad: Alta
area: Panel
tipo: Mejora
esfuerzo: M
orden: 199
creado: 2026-12-08
completado: 2026-12-08
propuesta: P32
origen: Insertar marcos desde el documento (sin depender de Editing Toolbar; sin lib reutilizable)
cssclasses:
  - backlog
---

# Document bar mínima en notas md

> [!success] Hecho 2026-12-08
> Barra propia anclada a `MarkdownView` de notas `.md` en edición: formato core + insertar marco Composio. Sin fork de Editing Toolbar. **Fuera de alcance:** quitar insertar de la vista derecha; ribbon Word; integración Note Toolbar.

## Contexto / Problema

> [!info] Situación
> Insertar un fence `composio` solo estaba en la vista lateral (`insertBlock`). No hay librería Obsidian de «document toolbar» reusable; Editing Toolbar no auto-instala ni ofrece API de botones ricos.

## Propuesta

> [!tip] Qué haremos
> - Helper compartido `insert-frame` + picker (tool → tipo) + comando.
> - `ui/document-bar.ts` + CSS; montaje en leaf elegible.
> - Botones: bold / italic / link / heading (comandos core) + Insertar marco Composio.
> - Mantener insertar en la vista derecha en este ítem.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Document bar solo en `.md` + MarkdownView + modo source
> - [x] Botón Composio inserta marco vía suggester
> - [x] Comando `insert-frame` disponible
> - [x] Test de elegibilidad; lint/test/build OK
> - [x] [[Documentación/Desarrollo|Desarrollo]] menciona document bar

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Ficha
> - [x] insert-frame + picker + comando
> - [x] document-bar + CSS
> - [x] Verificación / docs

## Documentación / Enlaces

> [!note] Enlaces
> [[Panel y uso]] · [[Mover ui-panel a ui-view sin barrel]] · [[Documentación/Desarrollo|Desarrollo]]

## Implementación

> [!example]- Detalle
>
> ### Resumen
> Document bar sticky en `contentEl` de notas `.md` en source. Formato vía `app.commands.executeCommandById`. Insertar marco con FuzzySuggest (reusa `WorkflowPicker`) y `insertFrameIntoNote`.
>
> ### Archivos / commits
> - `src/modules/documents/insertion/document-bar-target.ts`, `src/modules/documents/insertion/insert-frame.ts`
> - `src/modules/documents/insertion/document-bar.ts`, `src/modules/documents/insertion/insert-frame-picker.ts`, `src/ui/styles/document-bar.css`
> - `src/ui/view/detail.ts` (delega en el helper), `src/main.ts`, i18n, test
>
> ### Decisiones
> - Sin dependencia de Editing Toolbar; barra propia delgada.
> - Vista derecha conserva «Insertar bloque» (ítem futuro para limpiarla).
>
> ### Pendiente
> Quitar insertar de la vista lateral; polish mobile; integración blanda con Note Toolbar.
>
> ### Versión
> Build local (release no obligatorio en esta ficha).
