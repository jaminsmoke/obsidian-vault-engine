---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 405
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Contextualizar la base de src]]"
propuesta: P49
origen: Fase 2 de P48; core/lib y core/payload seguían siendo bolsas
cssclasses:
  - backlog
---

# Separar core por dominio

## Contexto / Problema

> [!info] Situación actual
> [[Documentación/Desarrollo/Backlog/Fichas/Contextualizar la base de src|P48]] agrupó la base en `src/core/`, pero dejó dentro `api/`, `payload/` y `lib/` con sus nombres genéricos. `lib/` seguía mezclando cuatro dominios y `payload/` mezclaba ejecución con datos.

## Por qué importa

> [!warning] Impacto
> - `core/lib` no decía si un archivo era seguridad, caché o catálogo.
> - `payload/execution` y `payload/format` no pertenecen al mismo dominio.
> - Los imports seguían ocultando la frontera real entre Composio, datos, seguridad y runtime.

## Propuesta

> [!tip] Qué hicimos
> Disolver `core/api`, `core/payload` y `core/lib` en cinco dominios:
>
> ```text
> src/core/
>   composio/   # cliente, catálogo, tools, ejecución y ajustes
>   data/       # path, colección, formato, tabla, guards, json, posix
>   security/   # cifrado, secretos, claves y modo seguro
>   runtime/    # caché, límites, tiempos, errores, vault y release notes
>   i18n/
> ```
>
> `payload/index.ts` pasa a `data/index.ts` y deja de reexportar ejecución; los consumidores de `execution`/`action-value` apuntan a `core/composio/`.

## Mapa de movimientos

> [!abstract] Archivos
>
> | Antes | Ahora |
> | --- | --- |
> | `core/api/composio.ts` | `core/composio/client.ts` |
> | `core/payload/action-value.ts`, `execution.ts` | `core/composio/` |
> | `core/payload/{column,collection,format,path,table,index}.ts` | `core/data/` |
> | `core/lib/{catalog,default-settings,execution-log,execution-policy,snippet,tool-cache,tool-groups,tool-kind,user-ids}.ts` | `core/composio/` |
> | `core/lib/settings-mapping.ts` | `core/composio/settings.ts` |
> | `core/lib/{guards,json,posix}.ts` | `core/data/` |
> | `core/lib/{key-shape,safe-mode,scoped-key,secrets,secure,security-card}.ts` | `core/security/` |
> | `core/lib/{disk-cache,errors,gzip,limits,open-external,release-notes,timing,vault-path}.ts` | `core/runtime/` |
>
> Tests y fixtures se mueven con su módulo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `src/core/` solo contiene `composio/`, `data/`, `security/`, `runtime/` e `i18n/`.
> - [x] No existen `core/api/`, `core/payload/` ni `core/lib/`.
> - [x] `data/index.ts` no reexporta ejecución.
> - [x] Los consumidores de ejecución apuntan a `core/composio/`.
> - [x] Los 72 tests siguen junto a su módulo.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Arquitectura, Desarrollo y Cobertura reflejan los dominios.
> - [x] Sin cambios de comportamiento.

## Verificación

> [!success] Antes de cerrar
> - [x] `bun test` con los 582 casos actuales.
> - [x] Build y lint en verde.
> - [x] Sin imports rotos ni barrels de ejecución en data.
> - [x] Cobertura y arquitectura actualizadas.
> - [x] Release 0.5.43 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Contextualizar la base de src|P48]].

## Implementación

> [!example]- Implementación 2026-12-09 (cierre 0.5.43)
>
> ### Resumen
> 66 archivos movidos y 98 con imports reescritos. `core/` queda con cinco dominios y sin carpetas genéricas.
>
> ### Decisiones
> - **`payload/index.ts` → `data/index.ts`:** solo reexporta datos; ejecución vive en `core/composio/execution.ts` y `action-value.ts`.
> - **`settings-mapping` → `composio/settings.ts`:** valida URL base y mapea ajustes de Composio.
> - **`errors`, `release-notes`, `vault-path` a runtime:** son utilidades de soporte, no dominio de Composio.
> - **`catalog` y `user-ids` a composio:** catálogo y alcance de cuenta son parte del dominio del cliente.
>
> ### Resultado
> - 72 archivos de test, 582 casos, 2 041 expectativas.
> - 130 módulos; 72 con test hermano, 4 indirectos y 54 con decisión anotada.
> - `main.js` 451.5 kb; sin cambios funcionales.