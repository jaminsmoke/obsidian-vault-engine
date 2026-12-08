---
estado: Hecho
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

> [!success] Hecho 2026-12-08
> Bloques A–C cerrados. Complementario a [[Revisión masiva de documentación]] (docs del vault).

## Contexto / Problema

> [!info] Situación al arrancar (pase 2026-12-08)
> - `src/main.ts` mezclaba bootstrap, cachés, inline, ajustes e imágenes.
> - Helpers de formato copiados entre `workspace/`, `workpage/` y `ui/config`.
> - Cachés tools/toolkits casi calcadas; límites mágicos desincronizados.
> - Restos: prefijo `Workflows/` en embed, JSON de tools legado, migración Org key, i18n huérfana, export muerto.

## Por qué importa

> [!warning] Impacto
> Cada feature tocaba dos sitios «iguales» o números sueltos que se desincronizan. Unificar reduce bugs y hace visibles fallos reales en reviews.

## Propuesta

> [!tip] Qué hicimos
>
> ### A — Shared puro
> - `lib/guards.ts`, `lib/posix.ts`, `lib/vault-path.ts`, `workflows/shared/` (extensiones + `isValidBaseRef`).
>
> ### B — `main.ts` y cachés
> - `lib/disk-cache`, `lib/limits`, `lib/timing`; módulos `plugin/*`; `main.ts` bajo el tope.
>
> ### C — Restos y limpieza
> - Decisiones de legado documentadas (abajo).
> - Borrado `isUnderWorkspacePackage`; i18n huérfana; Notices vía `common.composioNotice`.
> - Literales → constantes / i18n (`DEFAULT_WORKSPACE_WORKFLOW_FILE`, `settings.groupWorkspaces`, `wf.returnBaseSuffix`).
> - Patrón `this: Host` y excepción de naming en [[Documentación/Desarrollo|Desarrollo]].

## Decisiones de legado (bloque C)

> [!note] Cortes
> - **`Workflows/` en embed:** retirado. Solo rutas absolutas bajo `Workspaces/` cuentan; el resto se resuelve relativo al Canvas. Vaults con Bases aún bajo `Workflows/` deben moverlas o usar ruta relativa (cubre [[Revisión masiva de documentación]]).
> - **`tools-cache.json` plano:** se mantiene como parte de `DiskCache` con gzip (leer plano → al escribir `.gz` se borra el JSON). No es deuda temporal; es el camino de migración genérico.
> - **Org API key (desde 0.5.12):** la limpieza al cargar se **conserva hasta 0.6**. Barata y con tests; quitar campos `orgApiKey*` del tipo queda para el salto mayor.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `optionalText`, `posix`, `ensureFolder*`, `isRecord` y la regex `.base` existen **una sola vez**
> - [x] `workflows/*` no importa `isRecord` desde `blocks/helpers`
> - [x] Extensiones `.workflow` / `.workpage` / `.base` salen de constantes únicas
> - [x] `main.ts` claramente bajo el tope; cachés tools/toolkits comparten helper
> - [x] Módulo de límites/TTL; el `2000` no está hardcodeado en tres sitios desincronizados
> - [x] Decisión documentada sobre `Workflows/`, caché JSON legada y migración Org key
> - [x] Sin exportaciones muertas relevantes; i18n huérfana y `Composio:` manual corregidos
> - [x] `bun test`, build y lint en verde; sin regresiones de comportamiento

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Extraer guards / vault-path / shared de formatos
> - [x] Unificar cachés y aligerar `main.ts`
> - [x] Constantes de límites y tiempos + i18n `{max}`
> - [x] Restos legado + i18n huérfana + literales
> - [x] Actualizar [[Documentación/Desarrollo|Desarrollo]] (patrones y excepciones)
> - [x] Tests / humo breve

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Lint OK
> - [ ] Probado en Obsidian (si aplica)
> - [x] Docs / changelog (ficha + Desarrollo)
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> [[Partir los monolitos base.ts y panel.ts e internacionalizar]] (hecho; este ítem es la siguiente pasada)
> [[Revisión masiva de documentación]] (docs del vault; complementary)
> [[Documentación/Desarrollo|Desarrollo]] — árbol, naming y patrón `this: Host`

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

> [!example]- Bloque B (2026-12-08)
>
> ### Resumen
> - `main.ts`: ~781 → ~370 líneas reales; ya no depende del skip de blancos.
> - `lib/limits.ts`, `lib/timing.ts`, `lib/disk-cache.ts` + `test/disk-cache.test.ts`
> - `plugin/catalog-cache.ts`, `inline-render.ts`, `external-images.ts`, `settings-io.ts`
> - `engine/run.ts` y `storage/rows.ts` usan `MAX_*`; i18n con `{max}`
>
> ### Desviaciones
> - El texto es ahora «2000» (antes «2.000» / «2,000»): `t()` no formatea números.
> - Métodos de caché pasan a públicos para los módulos de `plugin/`.

> [!example]- Bloque C (2026-12-08)
>
> ### Resumen
> - `base-embed.ts`: solo `Workspaces/` como ruta absoluta (sin `Workflows/`).
> - Borrado `isUnderWorkspacePackage`.
> - i18n: quitadas 6 claves huérfanas; añadidas `settings.groupWorkspaces`, `wf.returnBaseSuffix`.
> - Notices manuales → `common.composioNotice`; `Flujo.workflow` → `DEFAULT_WORKSPACE_WORKFLOW_FILE`.
> - [[Documentación/Desarrollo|Desarrollo]]: patrón `this: Host` + excepción plural `blocks` vs `load|render`.
> - Org key: limpieza retenida hasta 0.6; DiskCache plano = migración genérica permanente.
