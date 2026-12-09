---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 410
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Separar core por dominio]]"
propuesta: P50
origen: Varias carpetas planas ya mezclan 8–13 archivos con responsabilidades distintas
cssclasses:
  - backlog
---

# Subdividir carpetas planas

## Contexto / Problema

> [!info] Situación actual
> Tras [[Documentación/Desarrollo/Backlog/Fichas/Separar core por dominio|P49]], la estructura de primer y segundo nivel es clara. Pero varias carpetas siguen planas con demasiados archivos:
>
> | Carpeta | Archivos | Mezcla |
> | --- | --- | --- |
> | `core/composio/` | 13 | cliente, catálogo, tools, ejecución, ajustes e identidad |
> | `modules/documents/frames/` | 10 + `form/ load/ render/` | base, entrypoints, helpers e inline |
> | `core/data/` | 9 | paths, formato/tabla, colección y guards |
> | `modules/documents/frames/render/` | 9 | renderizadores y dispatcher |
> | `modules/workspaces/workflows/canvas/` | 9 | formato/grafo, edición, inserción y comandos |
> | `core/runtime/` | 8 | caché, tiempos, errores, vault y utilidades |
> | `modules/workspaces/workflows/ui/` | 7 | tarjeta, inspector, picker y embeds |
> | `ui/settings/` | 7 | secciones paralelas de ajustes |
> | `core/security/` | 6 | claves/cifrado y política/modo seguro |
> | `modules/documents/` | 6 | inserción, barra y render inline |
> | `modules/workspaces/packages/` | 6 | manifiesto, ciclo de vida y UI del explorador |
> | `engine/`, `nodes/` | 6 cada una | piezas pares del motor y la librería |
>
> No todas piden subcarpetas: `engine/`, `nodes/`, `render/`, `canvas/` y `ui/settings/` son grupos de piezas pares; partirlas añade profundidad sin mejorar la lectura. La ficha se centra en las que mezclan responsabilidades.

## Por qué importa

> [!warning] Impacto
> - `core/composio` obliga a abrir archivos para separar cliente, tools y ejecución.
> - `frames/` mezcla base, entrypoints y helpers; el lector no ve qué archivo es un tipo de marco.
> - `core/runtime` y `core/data` vuelven a ser bolsas pequeñas después de P49.
> - Sin criterio, la próxima capacidad acabará otra vez en una carpeta plana.

## Propuesta

> [!tip] Fase 1 (recomendada): base por dominio
>
> ```text
> core/
>   composio/
>     client.ts catalog.ts user-ids.ts
>     execution/   action-value.ts execution.ts execution-log.ts execution-policy.ts
>     tools/       snippet.ts tool-cache.ts tool-groups.ts tool-kind.ts
>     settings/    default-settings.ts settings.ts
>   data/
>     index.ts guards.ts json.ts collection.ts
>     paths/       path.ts posix.ts
>     format/      format.ts table.ts column.ts
>   security/
>     keys/        key-shape.ts scoped-key.ts secrets.ts secure.ts
>     policy/      safe-mode.ts security-card.ts
>   runtime/
>     errors.ts open-external.ts release-notes.ts vault-path.ts
>     cache/       disk-cache.ts gzip.ts
>     time/        limits.ts timing.ts
> ```
>
> **Fase 2: producto y documentos**
>
> ```text
> modules/documents/
>   inline-render.ts load-cache.ts
>   insertion/
>     document-bar-target.ts document-bar.ts insert-frame.ts insert-frame-picker.ts
>   frames/
>     inline-editor.ts
>     base/        base.ts factory.ts resolve.ts
>     entrypoints/ actions.ts collections.ts values.ts
>     shared/      helpers.ts table.ts types.ts
>     form/ load/ render/   # se quedan
>   ...
>
> modules/workspaces/packages/
>   manifest/    format.ts package.ts
>   lifecycle/   create.ts gates.ts
>   ui/          commands.ts explorer.ts
>
> modules/workspaces/workflows/ui/
>   card/        appearance.ts base-embed.ts card.ts output.ts
>   inspector/   config.ts inspector.ts
>   picker.ts
> ```
>
> **Se quedan planas:** `engine/`, `nodes/`, `canvas/`, `frames/render/`, `ui/settings/`, `host/`, `i18n/`. Son grupos de piezas pares o carpetas pequeñas; subdividirlas no aporta.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `core/composio`, `core/data`, `core/security` y `core/runtime` usan las subcarpetas de la fase 1.
> - [x] `modules/documents`, `frames` (raíz), `packages` y `workflows/ui` usan las de la fase 2.
> - [x] No se crean carpetas de un solo archivo salvo que agrupen un concepto claro.
> - [x] Los tests y fixtures siguen junto a su módulo.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Arquitectura, Desarrollo y Cobertura reflejan los niveles nuevos.
> - [x] Sin cambios de comportamiento.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Fase 1: mover `core/composio`, `core/data`, `core/security` y `core/runtime`.
> - [x] Recalcular imports internos y de módulos/UI.
> - [x] Fase 2: mover documentos, `frames` raíz, `packages` y `workflows/ui`.
> - [x] Recalcular imports y rutas de fixtures.
> - [x] Actualizar `Arquitectura.md`, `Desarrollo.md` y `Cobertura actual.md`.
> - [x] Verificar tests, build y lint.

## Verificación

> [!success] Antes de cerrar
> - [x] `bun test` con los 582 casos actuales.
> - [x] Build y lint en verde.
> - [x] Sin imports rotos ni carpetas vacías.
> - [x] Cobertura y arquitectura actualizadas.
> - [x] Release 0.5.44 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Separar core por dominio|P49]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Contextualizar la base de src|P48]].

## Implementación

> [!example]- Implementación 2026-12-09 (cierre 0.5.44)
>
> ### Resumen
> 77 archivos movidos y 107 con imports reescritos. Las carpetas planas grandes quedan divididas; las de piezas pares se conservan.
>
> ### Fase 1
> - `core/composio/{execution,tools,settings}/`; `client`, `catalog` y `user-ids` en la raíz.
> - `core/data/{paths,format}/`; `index`, `guards`, `json` y `collection` en la raíz.
> - `core/security/{keys,policy}/`.
> - `core/runtime/{cache,time}/`; errores, vault, release notes y open-external en la raíz.
>
> ### Fase 2
> - `documents/insertion/`; `inline-render` y `load-cache` en la raíz.
> - `frames/{base,entrypoints,shared}/`; `inline-editor` en la raíz y `form/load/render` intactos.
> - `packages/{manifest,lifecycle,ui}/`.
> - `workflows/ui/{card,inspector}/`; `picker` en la raíz.
>
> ### Sin mover
> - `engine/`, `nodes/`, `canvas/`, `frames/render/`, `ui/settings/`, `host/` e `i18n/`: piezas pares o grupos pequeños.
>
> ### Resultado
> - 72 archivos de test, 582 casos, 2 041 expectativas.
> - 130 módulos; 72 con test hermano, 4 indirectos y 54 con decisión anotada.
> - `main.js` 451.9 kb; sin cambios funcionales.
