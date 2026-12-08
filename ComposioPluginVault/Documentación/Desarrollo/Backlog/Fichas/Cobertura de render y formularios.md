---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 380
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Cobertura de carga y caché]]"
propuesta: P44
origen: Huecos de render y formularios anotados en P42
cssclasses:
  - backlog
---

# Cobertura de render y formularios

## Contexto / Problema

> [!info] Situación actual
> Quedan sin test hermano los módulos de pintado y el formulario:
>
> - `src/modules/documents/frames/render/chart.ts`, `fields.ts`, `list.ts`, `table.ts`, `timeline.ts`, `value.ts`.
> - `src/modules/documents/frames/form/form.ts` (y `actions.ts`, acoplado a Obsidian).
>
> Son módulos de DOM: no tiene sentido probar Obsidian, pero sí la parte de datos que deciden (normalizar filas, elegir series, validar formularios, formatear celdas). El mapa está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].

## Por qué importa

> [!warning] Impacto
> - Los renderizadores transforman el JSON de la tool en filas, series y campos; un fallo de normalización se ve como una tabla vacía o un gráfico mal.
> - `form/form` valida y compone los argumentos de una acción de escritura; un error ahí puede enviar datos incorrectos.
> - Hoy cualquier cambio en estas capas obliga a abrir Obsidian y probar a mano cada tipo de marco.

## Propuesta

> [!tip] Qué haremos
> Separar la parte pura de cada módulo de render a funciones pequeñas (en el mismo archivo o en un helper hermano) y probar esa parte:
>
> - **Datos de render**: normalización de filas, selección de series, campos visibles y formato de celdas.
> - **Formulario**: validación y composición de argumentos sin DOM.
> - **DOM**: el pintado final queda exento con motivo, salvo que se pueda probar con elementos simulados sin arrastrar Obsidian.
>
> No se reescribe la UI: solo se extrae lo que hoy está mezclado con `createEl`.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Cada módulo de `frames/render/` tiene test hermano de su parte pura o exención anotada.
> - [x] `frames/form/form.ts` tiene test de validación o la lógica extraída probada.
> - [x] Las extracciones no cambian el DOM ni el comportamiento visible.
> - [x] [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] refleja la nueva cobertura y las exenciones.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Sin cambios funcionales no intencionados.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar `frames/render/*` y separar la lógica de datos del pintado.
> - [x] Escribir los tests hermanos de datos de render.
> - [x] Revisar `frames/form/form.ts` y extraer validación/composición.
> - [x] Escribir su test hermano.
> - [x] Anotar el DOM exento que quede.
> - [x] Actualizar cobertura y verificar.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests nuevos en verde y aislados.
> - [x] Casos de datos vacíos, tipos inesperados y validación incluidos.
> - [x] La UI se ve igual en una revisión manual rápida.
> - [x] Build y lint sin excepciones nuevas.
> - [x] Cobertura actualizada.
> - [x] Release 0.5.38 publicado.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - Anterior: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de carga y caché|P43]].
> - Relacionadas: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

## Implementación

> [!example]- Implementación 2026-12-08 (cierre 0.5.38)
>
> ### Resumen
> 5 tests hermanos y 3 extracciones pequeñas para separar datos de DOM. La UI no cambia: los mismos cálculos, ahora en funciones probadas.
>
> ### Tests añadidos
>
> | Módulo | Test | Qué fija |
> | --- | --- | --- |
> | `frames/render/window` | `window.test.ts` | límite 1–200 de listas y timelines |
> | `frames/render/table` | `table.test.ts` | pageSize, páginas, ajuste de página y filas |
> | `frames/render/chart` | `chart.test.ts` | coordenadas de línea y porcentaje de barra |
> | `frames/render/fields` | `fields.test.ts` | path, template, vacíos, prefijos y enlaces seguros |
> | `frames/form/values` | `values.test.ts` | recorte, obligatorios, números y JSON |
>
> ### Extracciones
> - `collectionWindow` en `render/window.ts`; lo usan `list` y `timeline`.
> - `tableWindow` en `render/table.ts`; sustituye el cálculo inline de página.
> - `lineCoordinates` y `barPercent` en `render/chart.ts`.
> - `fieldDisplay` en `render/fields.ts`.
> - `formFieldValue` en `form/values.ts`; `form.ts` lo consume en `collectForm`.
>
> ### Decisiones
> - **DOM exento:** `list`, `timeline`, `value`, `form/form` y `form/actions` no se prueban en su parte de pintado; su lógica de datos ya vive en módulos probados o en `payload/format`.
> - **Sin cambios visibles:** las extracciones conservan límites, redondeos y textos.
>
> ### Resultado
> - 69 archivos de test, 571 casos, 2 013 expectativas.
> - `bun test`, `bun run build` y `bun run lint` en verde.
> - Cobertura directa: 69 módulos; indirecta: 3; sin test hermano: 52 con decisión anotada.
