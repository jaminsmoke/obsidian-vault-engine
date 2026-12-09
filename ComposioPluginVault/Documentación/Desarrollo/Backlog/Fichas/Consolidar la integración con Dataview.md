---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 440
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Adaptadores de Dataview y Templater]]"
propuesta: P56
origen: Revisión de qué delegar en Dataview y qué retirar tras el MVP de P53
cssclasses:
  - backlog
---

# Consolidar la integración con Dataview

> [!success] Revisión 2026-12-09
> **No hay código propio que merezca retirarse.** Dataview cubre consultas de bóveda; nosotros cubrimos datos de Composio, el render de workflows y archivos que Dataview no indexa. Retirar los solapamientos aparentes obligaría a que rutas core dependieran de un plugin opcional, y el ahorro sería de decenas de líneas. Donde sí hay margen es en hacer el puente más útil.

## Contexto / Problema

> [!info] Situación actual
> P53 cerró el MVP: adaptador `src/integrations/dataview.ts` y nodo `dataview` con consultas `LIST`/`TABLE`, límite y errores locales. Funciona con Dataview 0.5.68, pero la consulta es estática, el origen es siempre el archivo `.workflow` y el inspector solo muestra los ajustes.
>
> La pregunta era si podíamos **borrar código nuestro** porque Dataview lo haga mejor. Se auditó todo lo que toca notas, frontmatter, tablas y búsqueda, y el trabajo restante se dividió en fichas.

## Auditoría: quién hace qué

| Necesidad | Dónde está hoy | ¿Dataview puede? | Decisión |
| --- | --- | --- | --- |
| Consultar notas por tag, carpeta o frontmatter | Nodo `dataview` | Sí, DQL completo | Mantener. No tenemos un motor DQL propio que borrar: el nodo es un puente. |
| Leer el frontmatter de la nota actual (`{{frontmatter.x}}`) | `frames/base/resolve.ts` (~40 LOC) | Sí, pero con dependencia opcional | Mantener. Es core y se usa en bloques sin Dataview. |
| Construir el catálogo de 1.769 fichas de tools | `core/composio/catalog.ts` (144 LOC) | Sí, `dv.pages` con frontmatter | Mantener. Debe funcionar al arrancar y sin Dataview; dos caminos costarían más que el escaneo actual. |
| Localizar workflows `.workflow`/`.canvas` | `canvas/locator.ts` (67 LOC) | No indexa esos formatos | Mantener. |
| Ordenar y filtrar respuestas de tools | Nodos `for`, `if` y `print` | No: no son páginas de la bóveda | Mantener. |
| Pintar tablas y listas en bloques, paneles y Canvas | `appendDataTable`, `print` | Solo dentro de notas, como bloque | Mantener. Además necesitamos filas para seguir el workflow, no solo render. |
| Publicar filas en una Base | `storage/rows` | No | Mantener. |

## Veredicto sobre retirar código

> [!warning] Lo que se descarta
> - **El catálogo no se delega.** Es la única pieza grande (144 LOC), pero es core, se cachea y debe funcionar antes de que Dataview cargue su índice. Un camino alternativo con `dv.pages` añadiría código y una dependencia opcional en la ruta crítica.
> - **`resolve.ts` no se delega.** Ahorraríamos ~40 LOC y ganaríamos un fallo silencioso cuando Dataview no esté habilitado.
> - **Tablas y columnas no se delegan.** Dataview renderiza Markdown en notas; nuestros workflows necesitan datos y el Canvas/inspector necesitan DOM propio.
> - **No se retira nada.** Se revisará solo si el uso real muestra consultas repetidas que podamos sustituir por DQL.

## Reparto por releases

> [!tip] Plan acordado
> | Release | Fichas | Tema |
> | --- | --- | --- |
> | **0.5.50** ✅ | [[Documentación/Desarrollo/Backlog/Fichas/Parámetros en consultas de Dataview|P57]] + [[Documentación/Desarrollo/Backlog/Fichas/Origen configurable para Dataview|P58]] | Consultas reutilizables: parámetros y origen. Ambas S y comparten motor/adaptador. |
> | **0.5.51** ✅ | [[Documentación/Desarrollo/Backlog/Fichas/Editar consultas de Dataview desde el inspector|P59]] + [[Documentación/Desarrollo/Backlog/Fichas/Soporte TASK en el nodo Dataview|P60]] | Autoría y tareas: edición desde el inspector y consultas `TASK`. |
>
> Si P60 crece más de lo previsto, 0.5.51 puede publicar solo P59 y P60 pasa a 0.5.52. P57 va primero porque P58 reutiliza su interpolación.

## Fichas creadas

> [!abstract] Desglose
> - [[Documentación/Desarrollo/Backlog/Fichas/Parámetros en consultas de Dataview|P57]] — `{{input.*}}` dentro de `query` · Alta · S · 0.5.50 ✅.
> - [[Documentación/Desarrollo/Backlog/Fichas/Origen configurable para Dataview|P58]] — `origin` y `this` predecibles · Media · S · 0.5.50 ✅.
> - [[Documentación/Desarrollo/Backlog/Fichas/Editar consultas de Dataview desde el inspector|P59]] — formulario `query`/`limit`/`origin` · Media · S · 0.5.51 ✅.
> - [[Documentación/Desarrollo/Backlog/Fichas/Soporte TASK en el nodo Dataview|P60]] — tareas aplanadas a filas · Media · M · 0.5.51 ✅.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Auditoría de solapamientos completada.
> - [x] Veredicto: no se retira código core.
> - [x] Mejoras desglosadas en fichas implementables.
> - [x] Reparto por releases acordado.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Auditar consultas, frontmatter, catálogo, tablas y búsqueda.
> - [x] Decidir qué se mantiene y qué se descarta.
> - [x] Crear P57–P60 con criterios y verificación.
> - [x] Asignar 0.5.50 y 0.5.51.
> - [x] Delegar la implementación en las fichas hijas.

## Verificación

> [!success] Antes de cerrar
> - [x] Las fichas hijas están enlazadas y sin duplicar criterios.
> - [x] El reparto respeta dependencias (P57 antes que P58).
> - [x] No hay cambios de código en esta revisión.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Parámetros en consultas de Dataview|P57]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Origen configurable para Dataview|P58]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Editar consultas de Dataview desde el inspector|P59]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Soporte TASK en el nodo Dataview|P60]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — MVP.
> - [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]] — decisión de integrar.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09
> Revisión y desglose hechos sin cambios de código. La implementación vive en P57–P60:
>
> - **0.5.50:** P57 (parámetros) + P58 (origen) — hechas y publicadas.
> - **0.5.51:** P59 (inspector) + P60 (TASK) — hechas y publicadas.
>
> El contrato de filas de `TABLE`/`LIST` se documenta en P57; el de `TASK`, en P60. La guarda de disponibilidad de la API queda como seguimiento si aparece un fallo real de carga, no como trabajo especulativo.
