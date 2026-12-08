---
estado: En curso
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 195
creado: 2026-12-08
depende_de:
  - "[[Partir los monolitos base.ts y panel.ts e internacionalizar]]"
propuesta: P28
origen: Pase post-monolitos / i18n — duplicación y restos en src/
cssclasses:
  - backlog
---

# Higiene de src tras monolitos e i18n

> [!note] En curso 2026-12-08
> **Bloques A y B hechos.** Siguiente: bloque C (restos legado, i18n huérfana, literales, docs de patrones).

## Contexto / Problema

> [!info] Situación actual (pase 2026-12-08)
> - `src/main.ts` y `src/styles.css` son lo único en la raíz: el CSS es el entry de `@import` (OK); `main.ts` sigue mezclando bootstrap, cachés, inline, ajustes e imágenes y está al límite del tope (pasa `max-lines` gracias a skip blancos/comentarios).
> - Helpers de formato **copiados** entre `workspace/`, `workpage/` y `ui/config` (`optionalText`, `posix`, `ensureFolder`, regex `.base`).
> - Cachés de tools y toolkits en `main.ts` casi calcadas (TTL 10 min / disco 7 días duplicados ×2).
> - Límites mágicos: `2000` filas en motor y Bases; `pageSize` distintos sin módulo común; duraciones de Notice sueltas.
> - Restos: prefijo `Workflows/` en `base-embed.ts`; `tools-cache.json` legado junto al `.gz`; migración Org key desde 0.5.12.
> - Claves i18n huérfanas / `Composio: …` a mano en un par de sitios; `isUnderWorkspacePackage` sin usos.
> - Naming singular/plural entre `blocks/*` y `load|render/*` (documentar o unificar).
>
> **Fuera de alcance (ya hecho):** reparto `base`/`panel`, `max-lines` en error, i18n UI + validación del motor, `InvalidWorkflowGraphError`, `default-settings.ts`. Complementario a [[Revisión masiva de documentación]] (docs del vault, no código).

## Por qué importa

> [!warning] Impacto
> Cada feature toca dos sitios «iguales» o números sueltos que se desincronizan (p. ej. el `2000` también está escrito en el texto i18n). Unificar reduce bugs y hace visibles fallos reales en reviews.

## Propuesta

> [!tip] Qué haremos
>
> ### A — Shared puro (prioridad alta)
> - `lib/guards.ts` (`isRecord`, `optionalText`) — workflows deja de depender de `blocks/helpers` para `isRecord`.
> - `lib/vault-path.ts` (`posix`, `ensureFolder`).
> - `workflows/shared/` (o similar): extensiones `.workflow` / `.workpage` / `.base`, regex de ref `.base`, predicados de extensión.
>
> ### B — `main.ts` y cachés (media)
> - Helper de caché en disco (tools + toolkits).
> - Extraer inline / settings / imagen a módulos claros; objetivo: `main` claramente por debajo del tope **sin** depender del skip de blancos.
> - `lib/timing.ts` o `lib/limits.ts`: TTL, sleeps, `MAX_WORKFLOW_ITEMS` / `MAX_BASE_ROWS`, page sizes; i18n con `{max}`.
>
> ### C — Restos y limpieza (media → baja)
> - Decidir versión de corte: quitar o documentar `Workflows/` en embed, JSON de tools legado, migración Org key.
> - Borrar `isUnderWorkspacePackage` si sigue sin usos; fusionar claves i18n huérfanas; `Notice` con `t("common.composioNotice")`.
> - Literales: `Flujo.workflow`, heading `Workspaces`, ` · Base` → i18n o constantes.
> - Documentar en [[Documentación/Desarrollo|Desarrollo]] el patrón `this: Host` + campos de clase, y la excepción de naming `blocks` vs `load|render` (o unificar en un commit dedicado).
>
> Commits pequeños; tests en verde en cada extracción; sin cambiar comportamiento observable ni romper `data.json` existentes.

## Ideas abiertas

> [!question] Por decidir al arrancar
> - ¿Versión mínima a partir de la cual se puede borrar `tools-cache.json` y el prefijo `Workflows/`?
> - ¿Unificar nombres `value`/`values` y `collection`/`collections` ahora, o solo documentar?
> - ¿`sleep` y límites viven en `lib/` o en `workflows/limits.ts` + `lib/timing.ts`?

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `optionalText`, `posix`, `ensureFolder*`, `isRecord` y la regex `.base` existen **una sola vez**
> - [x] `workflows/*` no importa `isRecord` desde `blocks/helpers`
> - [x] Extensiones `.workflow` / `.workpage` / `.base` salen de constantes únicas
> - [x] `main.ts` claramente bajo el tope; cachés tools/toolkits comparten helper
> - [x] Módulo de límites/TTL; el `2000` no está hardcodeado en tres sitios desincronizados
> - [ ] Decisión documentada sobre `Workflows/`, caché JSON legada y migración Org key
> - [ ] Sin exportaciones muertas relevantes; i18n huérfana y `Composio:` manual corregidos
> - [ ] `bun test`, build y lint en verde; sin regresiones de comportamiento

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Extraer guards / vault-path / shared de formatos
> - [x] Unificar cachés y aligerar `main.ts`
> - [x] Constantes de límites y tiempos + i18n `{max}`
> - [ ] Restos legado + i18n huérfana + literales
> - [ ] Actualizar [[Documentación/Desarrollo|Desarrollo]] (patrones y excepciones)
> - [ ] Tests / humo breve en Obsidian si se toca caché o embed

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Lint OK
> - [ ] Probado en Obsidian (si aplica)
> - [ ] Docs / changelog
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> [[Partir los monolitos base.ts y panel.ts e internacionalizar]] (hecho; este ítem es la siguiente pasada)
> [[Revisión masiva de documentación]] (docs del vault; complementary)
> [[Documentación/Desarrollo|Desarrollo]] — árbol y naming

## Implementación

> [!example]- Bloque A (2026-12-08)
>
> ### Resumen
> - `lib/guards.ts` — `isRecord`, `optionalText` (reexport en `blocks/helpers`)
> - `lib/posix.ts` — sin deps de Obsidian (tests)
> - `lib/vault-path.ts` — `ensureFolderTree` / `ensureLeafFolder` (+ reexport `posix`)
> - `workflows/shared/extensions.ts` + `base-ref.ts` (`isValidBaseRef`)
> - `workflowFileFromTitle` / `workpageFileFromTitle` unificados vía helper + constantes
>
> ### Desviaciones
> - Dos `ensure*`: árbol (create) vs hoja con conflicto (Bases); no eran clones.
> - `posix` separado de `vault-path` para no arrastrar `obsidian` a tests de formato.
>
> ### Pendiente
> Bloque B: `main.ts` + cachés + límites.

> [!example]- Bloque B (2026-12-08)
>
> ### Resumen
> - main.ts: ~781 → ~370 líneas reales (884 → 428 totales); ya no depende del skip de blancos.
> - lib/limits.ts — MEMORY_CACHE_TTL_MS, DISK_CACHE_TTL_MS, CONNECTION_WAIT_TIMEOUT_MS / CONNECTION_POLL_INTERVAL_MS, INLINE_RERENDER_DELAY_MS, MAX_WORKFLOW_ITEMS, MAX_BASE_ROWS
> - lib/timing.ts — sleep
> - lib/disk-cache.ts — DiskCache (leer/escribir/borrar/tamaño, gzip + JSON antiguo) y loadCacheItems (TTL + cabecera + no vacío); tests en 	est/disk-cache.test.ts
> - plugin/catalog-cache.ts, inline-render.ts, external-images.ts, settings-io.ts — funciones 	his: ComposioToolsPlugin asignadas como campos de clase
> - engine/run.ts y storage/rows.ts usan MAX_*; wfe.maxItems / wfe.baseMaxRows usan {max}
>
> ### Desviaciones
> - El texto es ahora «2000» (antes «2.000» en es / «2,000» en en): 	() no formatea números.
> - 	oolsAt, 	oolkitsAt, 
otifyToolsChanged y 
otifyToolkitsChanged pasan de private a públicos para los módulos de plugin/.
> - Sin cambio de formato en disco: 	ools-cache.json.gz (+ 	ools-cache.json antiguo) y 	oolkits-cache.json.
>
> ### Pendiente (bloque C)
> - Decidir cuándo borrar el 	ools-cache.json legado (ahora vive en DiskCache con gzip), Workflows/ en ase-embed.ts y la migración Org key (settings-io.ts).
> - Límites aún sueltos: equestLimit (50) en engine/run.ts, pageSize y duraciones de Notice.
> - Documentar el patrón 	his: Host y la excepción de naming locks vs load|render.