---
estado: Hecho
prioridad: Alta
area: Panel
tipo: Mejora
esfuerzo: M
orden: 330
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Document bar mínima en notas md]]"
propuesta: P35
origen: Ampliar document bar; inserción Composio ya vive ahí (P32)
cssclasses:
  - backlog
---

# Document bar con más acciones de edición

> [!success] Hecho 2026-12-08
> Barra con formato + estructura + Insertar marco. Comandos verificados en Obsidian (CLI `eval`).

## Contexto / Problema

> [!info] Situación actual
> La document bar solo ofrecía negrita, cursiva, enlace, heading + Insertar marco Composio.

## Por qué importa

> [!warning] Impacto
> Si la barra es el sitio principal para insertar marcos, tiene que cubrir lo básico del editor.

## Propuesta

> [!tip] Qué haremos
> Ampliar con comandos core que pasen prueba en source; mantener Insertar marco.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] La barra muestra acciones core más allá de las 4 iniciales.
> - [x] Checklist de comandos probados (abajo).
> - [x] Insertar marco Composio sigue en la barra.
> - [x] Tests de elegibilidad verdes; i18n de etiquetas nuevas.
> - [x] Docs de uso mencionan la barra ampliada.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Inventariar `editor:*` vía CLI (`obsidian commands filter=editor:`).
> - [x] Añadir botones; probar con `eval` + selección en source.
> - [x] Dejar solo los OK; i18n + grupos CSS existentes.
> - [x] Actualizar `docs/usage.md` / release notes.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests / build
> - [x] Probado en Obsidian (checklist)
> - [x] Docs / changelog
> - [x] Seguridad N/A

## Documentación / Enlaces

> [!note] Enlaces
> - Depende de: [[Document bar mínima en notas md]] (P32)
> - Siguiente: [[Vista lateral solo Conexiones]]
> - Código: `src/modules/documents/insertion/document-bar.ts`

## Implementación

> [!example]- Cierre 2026-12-08
>
> ### Resumen de lo implementado
> Dos grupos: formato (negrita, cursiva, tachado, resaltado, código inline, enlace, H1) y estructura (lista, numerada, checklist=2× cycle, cita, codeblock, indent/outdent) + Insertar marco.
>
> ### Checklist de comandos (source, selección «hola mundo»)
>
> | Comando / acción | Resultado |
> | --- | --- |
> | `editor:toggle-bold` | OK → `**…**` |
> | `editor:toggle-italics` | OK → `*…*` |
> | `editor:toggle-strikethrough` | OK → `~~…~~` |
> | `editor:toggle-highlight` | OK → `==…==` |
> | `editor:toggle-code` | OK → `` `…` `` |
> | `editor:insert-link` | OK → `[…]()` |
> | `editor:set-heading` | No cambia texto → **no usado**; barra usa `set-heading-1` |
> | `editor:set-heading-1` | OK → `# …` |
> | `editor:toggle-bullet-list` | OK |
> | `editor:toggle-numbered-list` | OK |
> | `editor:cycle-list-checklist` | 1× = viñeta; 2× = `- [ ]` → barra hace 2 cycles |
> | `editor:toggle-blockquote` | OK |
> | `editor:insert-codeblock` | OK |
> | `editor:indent-list` / `unindent-list` | OK |
>
> ### Archivos
> `src/modules/documents/insertion/document-bar.ts`, `src/core/i18n/{es,en}.ts`, `docs/usage.md`, `docs/release-notes.md`.
>
> ### Pendiente / seguimiento
> P36 (vista solo Conexiones).
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.35
