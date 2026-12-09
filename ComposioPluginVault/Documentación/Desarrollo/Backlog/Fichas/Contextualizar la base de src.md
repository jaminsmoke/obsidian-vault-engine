---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 400
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Limpieza de duplicaciones en src]]"
propuesta: P48
origen: api, payload, lib y plugin no explican su función a primera vista
cssclasses:
  - backlog
---

# Contextualizar la base de src

## Contexto / Problema

> [!info] Situación actual
> Tras [[Documentación/Desarrollo/Backlog/Fichas/Módulos Documents y Workspaces|P46]] y [[Documentación/Desarrollo/Backlog/Fichas/Limpieza de duplicaciones en src|P47]], `src/` tiene 130 módulos. `modules/` ya cuenta la historia del producto, pero la base sigue suelta en la raíz:
>
> | Carpeta | Archivos | Qué contiene | Problema |
> | --- | --- | --- | --- |
> | `api/` | 1 | `composio.ts`, cliente REST v3.1 | “api” no dice de qué servicio |
> | `payload/` | 8 | sobre de `execute` + path/colección/formato/tabla | mezcla ejecución con utilidades de datos |
> | `lib/` | 27 | seguridad, catálogo/tools, datos, runtime | bolsa sin criterio visible |
> | `plugin/` | 4 | ajustes, caché de catálogo, imágenes, desconexión | se confunde con “el plugin entero” |
> | `i18n/` | 3 | `es`, `en`, `t()` | contexto claro |
> | `ui/` | 13 | vista, ajustes, modales | contexto claro |
> | `modules/` | 73 | documentos y workspaces | contexto claro |
>
> El detalle de `lib/` mezcla cuatro familias: seguridad (`secure`, `secrets`, `scoped-key`, `key-shape`, `safe-mode`, `security-card`), Composio (`catalog`, `tool-cache`, `tool-groups`, `tool-kind`, `snippet`, `default-settings`, `execution-policy`, `execution-log`), datos/rutas (`guards`, `json`, `posix`, `vault-path`) y runtime (`disk-cache`, `gzip`, `limits`, `timing`, `settings-mapping`, `errors`, `open-external`, `release-notes`, `user-ids`).

## Por qué importa

> [!warning] Impacto
> - Un lector nuevo no sabe si `payload` es un concepto de Composio, de datos o de UI.
> - `lib` obliga a abrir archivos para descubrir que la mitad es seguridad y la otra mitad es caché/rutas.
> - `plugin/` parece el punto de entrada cuando el punto de entrada es `main.ts`.
> - Sin nombres por dominio, la regla de capas (`lib` no importa módulos) no se ve; hay que recordarla.

## Propuesta

> [!tip] Fase 1 (esta ficha)
> Agrupar la base y dar nombre a los dos casos más confusos:
>
> ```text
> src/
>   core/                 # base compartida por módulos y UI
>     api/                # cliente Composio (valorar renombrar a composio/)
>     payload/            # sobre de execute + datos
>     lib/                # utilidades compartidas
>     i18n/
>   host/                 # servicios del ciclo de vida (antes plugin/)
>     settings-io.ts catalog-cache.ts external-images.ts disconnect-all.ts
>   modules/              # documents y workspaces
>   ui/                   # vista, ajustes y modales
>   main.ts styles.css
> ```
>
> - **`core/`** dice “esto lo comparten los módulos”; no cambia los nombres internos todavía.
> - **`host/`** sustituye a `plugin/`: son servicios que necesitan la instancia del plugin.
> - `ui/` y `modules/` se quedan igual.
>
> **Fase 2 (ejecutada en [[Documentación/Desarrollo/Backlog/Fichas/Separar core por dominio|P49]])**
> - Partir `core/lib` por dominio: `core/security/`, `core/runtime/`, `core/data/` y lo de Composio junto al cliente.
> - Partir `core/payload`: `execution`/`action-value` al lado de Composio; `path`/`collection`/`format`/`table` a `core/data`.
> - `api/` pasa a `core/composio/client.ts`.

## Inventario de movimientos (fase 1)

> [!abstract] Archivos
>
> | Origen | Destino |
> | --- | --- |
> | `src/api/**` | `src/core/api/**` |
> | `src/payload/**` | `src/core/payload/**` |
> | `src/lib/**` | `src/core/lib/**` |
> | `src/i18n/**` | `src/core/i18n/**` |
> | `src/plugin/**` | `src/host/**` |
> | `src/modules/**` | sin cambios |
> | `src/ui/**` | sin cambios |
>
> Tests y fixtures se mueven con su módulo (SourceSide).

## Impacto técnico

> [!warning] Qué se toca
> - **Imports internos de la base:** `core/api`, `core/payload`, `core/lib` y `core/i18n` ganan un `../` para salir de `core/`.
> - **Imports de `modules/` y `ui/`:** todas las referencias a `payload`, `lib`, `i18n` y `api` pasan por `core/`.
> - **`main.ts`:** imports de `./api`, `./payload`, `./lib`, `./i18n` y `./plugin` cambian a `./core/...` y `./host/...`.
> - **`styles.css`:** solo si cambia algún CSS; en fase 1 no se mueve ningún estilo.
> - **Documentación:** `Arquitectura.md`, `Desarrollo.md`, `Cobertura actual.md` y fichas con rutas.
> - **Git:** movimientos con `renameSync`/`git mv`; el diff debe verse como renombrados.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Existe `src/core/` con `api/`, `payload/`, `lib/` e `i18n/`.
> - [x] `src/plugin/` ya no existe; sus servicios viven en `src/host/`.
> - [x] `src/modules/` y `src/ui/` no cambian de nivel.
> - [x] `main.ts` y todos los imports apuntan a `core/` y `host/`.
> - [x] Los 72 tests y sus fixtures siguen junto a su módulo.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Arquitectura, Desarrollo y Cobertura reflejan `core/` y `host/`.
> - [x] Sin cambios de comportamiento.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Crear `src/core/` y mover `api`, `payload`, `lib` e `i18n`.
> - [x] Renombrar `plugin/` a `host/`.
> - [x] Recalcular imports internos y de `main.ts`.
> - [x] Mover tests con su módulo.
> - [x] Actualizar `Arquitectura.md`, `Desarrollo.md` y `Cobertura actual.md`.
> - [x] Verificar tests, build y lint.
> - [x] Abrir fase 2 solo si `core/lib` sigue sin leerse claro. → Queda como ficha futura.

## Verificación

> [!success] Antes de cerrar
> - [x] `bun test` con los 582 casos actuales.
> - [x] Build y lint en verde.
> - [x] Sin imports rotos ni rutas antiguas.
> - [x] Cobertura y arquitectura actualizadas.
> - [x] Release 0.5.42 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Módulos Documents y Workspaces|P46]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Limpieza de duplicaciones en src|P47]].
> - Fase 2: separar `core/lib` y `core/payload` por dominio (ficha futura).

## Implementación

> [!example]- Implementación 2026-12-09 (cierre 0.5.42)
>
> ### Resumen
> La base sale de la raíz: `api`, `payload`, `lib` e `i18n` viven en `core/`; `plugin/` pasa a `host/`. Sin cambios de comportamiento.
>
> ### Estructura final
>
> ```text
> src/
>   core/
>     api/ payload/ lib/ i18n/
>   host/
>   modules/
>     documents/ workspaces/
>   ui/
>   main.ts styles.css
> ```
>
> ### Movimientos
> - `src/api`, `src/payload`, `src/lib`, `src/i18n` → `src/core/...`.
> - `src/plugin` → `src/host`.
> - Sin cambios en `modules/`, `ui/` ni estilos.
>
> ### Imports
> - 106 archivos reescritos.
> - `core/` conserva rutas relativas entre sus carpetas y gana un `../` solo al salir a `main`, `modules` o `ui`.
> - El resto inserta `core/` antes de `api`, `payload`, `lib` o `i18n`.
> - `main.ts` pasa de `./plugin/` a `./host/`.
>
> ### Resultado
> - 72 archivos de test, 582 casos, 2 041 expectativas.
> - 130 módulos; 72 con test hermano, 4 indirectos y 54 con decisión anotada.
> - `main.js` 451.4 kb; sin cambios funcionales.
