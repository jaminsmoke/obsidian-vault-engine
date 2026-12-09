---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: S
orden: 470
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Piloto real de Dataview en un workflow]]"
propuesta: P62
origen: P61; una salida TABLE de Dataview se pinta como lista en la work page
cssclasses:
  - backlog
---

# Tabla automática para salidas de registros

## Contexto / Problema

> [!info] Situación actual
> El piloto [[Documentación/Desarrollo/Backlog/Fichas/Piloto real de Dataview en un workflow|P61]] devuelve 9 filas de `toolkit`/`Total`. La work page las muestra como lista (`toolkit: googledrive · Total: 105`) porque `WorkflowOutput` resuelve `format: auto` como `list` para cualquier array.
>
> Una consulta `TABLE` de Dataview produce registros con columnas; una lista pierde esa forma y obliga a leer campo a campo.

## Por qué importa

> [!warning] Impacto
> - Los informes tabulares son el caso natural de DQL y de las salidas de tools.
> - El usuario espera una tabla cuando todas las filas son objetos, no una lista de resúmenes.
> - Afecta también a la work page de GitHub, que pinta repositorios como lista.

## Propuesta

> [!tip] Qué haremos
> - Cambiar la heurística de `format: auto` en `WorkflowOutput`:
>   - Array de registros (todas las filas son objetos) → tabla.
>   - Array de escalares o mixto → lista, como ahora.
> - Reutilizar `appendDataTable` y su inferencia de columnas (máximo 6) cuando no haya `columns`.
> - Mantener `format: table`, `format: list` y `format: json` como overrides explícitos.
> - No tocar la paginación ni el estado vacío.
>
> Alternativa descartada por ahora: añadir `format` a cada work page. Arreglaría el caso concreto pero dejaría la heurística equivocada para todos los demás.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] La work page de P61 muestra una tabla con `toolkit` y `Total`.
> - [x] La work page de GitHub muestra los repositorios como tabla.
> - [x] Un array de textos sigue mostrándose como lista.
> - [x] `format: table` y `format: list` siguen mandando.
> - [x] Hay tests de la heurística y del render.
> - [x] `docs/workflows.md` lo menciona.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir `automaticFormat` en `ui/card/output.ts`.
> - [x] Elegir tabla para arrays de registros en `format: auto`.
> - [x] Tests: registros, escalares, mixto, vacío y overrides.
> - [x] Revisar las work pages de P61 y GitHub en Obsidian.
> - [x] Documentar y publicar.

## Verificación

> [!success] Antes de cerrar
> - [x] P61 se ve como tabla sin tocar su work page.
> - [x] No hay regresiones en listas ni en prints.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.5.52 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Piloto real de Dataview en un workflow|P61]] — origen de la fricción.
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — plan de Dataview.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.5.52
> **Heurística.** `automaticFormat(data)` en `ui/card/output.ts`: un array no vacío en el que todas las filas son registros se renderiza como tabla; escalares, mixtos y vacío siguen como lista; un objeto suelto, como JSON; un escalar, como texto. `format: table` y `format: list` siguen mandando.
>
> **Prueba real.**
> - Work page de P61: `toolkit`/`Total` en tabla, con googledrive 105, gmail 63, notion 62…
> - Work page de GitHub: 51 repositorios en tabla de 6 columnas, paginada 1/6.
>
> **Verificación global.** 633 pass, 0 fail, 2 181 expectativas, 75 archivos. Build y lint en verde. `main.js` 482.0 kb.
