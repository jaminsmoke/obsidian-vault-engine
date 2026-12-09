---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 390
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Reorganizar src en torno a Workspaces]]"
propuesta: P46
origen: Agrupar capacidades de producto bajo src/modules (Documents y Workspaces)
cssclasses:
  - backlog
---

# Módulos Documents y Workspaces

## Contexto / Problema

> [!info] Situación actual
> Tras [[Documentación/Desarrollo/Backlog/Fichas/Reorganizar src en torno a Workspaces|P45]], `src/workspaces/` ya representa el dominio de paquetes. Pero la otra capacidad del plugin —insertar y renderizar marcos dentro de notas— sigue repartida entre `src/frames/`, `src/ui/document-bar.ts`, `src/ui/insert-frame-picker.ts`, `src/core/lib/insert-frame.ts`, `src/core/lib/document-bar-target.ts` y `src/host/inline-render.ts`.
>
> A nivel raíz conviven capacidades de producto (`workspaces`, documentos) con infraestructura compartida (`api`, `payload`, `lib`, `i18n`) y pegamento (`plugin`, `ui`, `main.ts`). No se distingue de un vistazo qué es módulo y qué es base.

## Por qué importa

> [!warning] Impacto
> - Un lector nuevo no sabe si `frames/` es infraestructura o una capacidad; está al mismo nivel que `lib/`.
> - La lógica de documentos está dispersa en cuatro carpetas y dos capas (`ui`, `plugin`, `lib`).
> - Sin una carpeta `modules/`, cada capacidad nueva vuelve a competir por un hueco en la raíz.
> - Dificulta la limpieza posterior de duplicaciones: no hay frontera clara entre módulos y shared.

## Propuesta

> [!tip] Qué haremos
> Crear `src/modules/` con dos capacidades y dejar la base compartida fuera:
>
> ```text
> src/
>   modules/
>     documents/
>       frames/                 # marcos de documento (fence composio)
>       document-bar.ts         # barra de acciones de la nota
>       insert-frame-picker.ts  # selector de marco
>       insert-frame.ts         # inserción del bloque
>       document-bar-target.ts  # detección de notas válidas
>       inline-render.ts        # composio: en línea
>       styles/document-bar.css
>     workspaces/               # lo que hoy vive en src/workspaces
>   api/ payload/ lib/ i18n/    # base compartida
>   plugin/ ui/                 # pegamento de Obsidian
>   main.ts styles.css
> ```
>
> - **`payload/` no se mueve:** lo comparten Documents y Workspaces; meterlo en un módulo crearía una dependencia cruzada.
> - **`lib/` sigue siendo shared:** solo se mueven a Documents los helpers que solo usa ese módulo (`insert-frame`, `document-bar-target`).
> - **`plugin/inline-render` pasa a Documents:** es render de documento, no ciclo de vida del plugin. `plugin/` se queda con ajustes, cachés e imágenes.
> - **`ui/` se queda con vista, ajustes y modales:** la barra de documento y el selector de inserción son de Documents.

## Inventario de movimientos

> [!abstract] Archivos
>
> | Origen | Destino |
> | --- | --- |
> | `src/workspaces/**` | `src/modules/workspaces/**` |
> | `src/frames/**` | `src/modules/documents/frames/**` |
> | `src/ui/document-bar.ts` | `src/modules/documents/insertion/document-bar.ts` |
> | `src/ui/insert-frame-picker.ts` | `src/modules/documents/insertion/insert-frame-picker.ts` |
> | `src/ui/styles/document-bar.css` | `src/modules/documents/styles/document-bar.css` |
> | `src/lib/insert-frame.ts` | `src/modules/documents/insertion/insert-frame.ts` |
> | `src/lib/document-bar-target.ts` (+ test) | `src/modules/documents/insertion/document-bar-target.ts` |
> | `src/plugin/inline-render.ts` (+ test) | `src/modules/documents/inline-render.ts` |
>
> Tests y CSS se mueven con su módulo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Existe `src/modules/` con `documents/` y `workspaces/`.
> - [x] `src/frames/` y `src/workspaces/` ya no existen en la raíz.
> - [x] `payload/`, `lib/`, `api/` e `i18n/` siguen fuera de `modules/`.
> - [x] La barra, el selector, la inserción y el render inline viven en `documents/`.
> - [x] `main.ts`, `styles.css` y `ui/view/connections.ts` apuntan a las nuevas rutas.
> - [x] Los 70 tests y sus fixtures siguen junto a su módulo.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Arquitectura, Desarrollo y Cobertura reflejan `modules/`.
> - [x] Sin cambios de comportamiento.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Crear `src/modules/` y mover `workspaces` y `frames`.
> - [x] Mover barra, selector, inserción, target e inline render a `documents/`.
> - [x] Recalcular imports internos (una o dos profundidades más).
> - [x] Actualizar `main.ts`, `ui/view/connections.ts` y `styles.css`.
> - [x] Mover tests y CSS con su módulo.
> - [x] Actualizar `Arquitectura.md`, `Desarrollo.md` y `Cobertura actual.md`.
> - [x] Verificar tests, build y lint.

## Verificación

> [!success] Antes de cerrar
> - [x] `bun test` con los 575 casos actuales.
> - [x] Build y lint en verde.
> - [x] Sin imports rotos ni rutas de estilo antiguas.
> - [x] Cobertura y arquitectura actualizadas.
> - [x] Release 0.5.40 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Reorganizar src en torno a Workspaces|P45]].
> - Siguiente: limpieza de duplicaciones y optimización de `src/` (P47).

## Implementación

> [!example]- Implementación 2026-12-08 (cierre 0.5.40)
>
> ### Resumen
> `src/modules/` agrupa las dos capacidades: `documents/` y `workspaces/`. La base compartida (`api`, `payload`, `lib`, `i18n`) queda fuera, igual que `plugin/` y `ui/`. Sin cambios de comportamiento.
>
> ### Estructura final
>
> ```text
> src/
>   modules/
>     documents/
>       frames/
>       document-bar.ts insert-frame.ts insert-frame-picker.ts
>       document-bar-target.ts inline-render.ts styles/
>     workspaces/
>       families/ packages/ workflows/ workpages/ fixtures/
>   api/ payload/ lib/ i18n/
>   plugin/ ui/
>   main.ts styles.css
> ```
>
> ### Movimientos
> - `src/workspaces` → `src/modules/workspaces`.
> - `src/frames` → `src/modules/documents/frames`.
> - `ui/document-bar`, `ui/insert-frame-picker`, `lib/insert-frame`, `lib/document-bar-target` y `plugin/inline-render` → `modules/documents`.
> - `ui/styles/document-bar.css` → `modules/documents/styles/document-bar.css`.
>
> ### Imports y build
> - Imports de módulos reajustados a una o dos profundidades más.
> - `main.ts`, `ui/view/connections.ts`, `ui/settings/tab.ts` y `styles.css` apuntan a `modules/`.
> - Tests y fixtures siguen junto a su módulo.
>
> ### Resultado
> - 70 archivos de test, 575 casos, 2 017 expectativas.
> - 128 módulos; 70 con test hermano, 4 indirectos y 54 con decisión anotada.
> - `main.js` 451.2 kb; sin cambios funcionales.
