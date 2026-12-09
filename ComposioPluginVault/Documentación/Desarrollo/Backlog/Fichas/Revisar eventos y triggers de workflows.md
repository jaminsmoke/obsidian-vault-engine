---
estado: Hecho
prioridad: Alta
area: Workflows
tipo: Investigación
esfuerzo: M
orden: 515
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Editing Toolbar como dependencia y retirar la barra propia]]"
propuesta: P71
origen: Separar los nodos de evento del resto y añadir page-open/custom como en Unreal
cssclasses:
  - backlog
---

# Revisar eventos y triggers de workflows

> [!success] Decisión 2026-12-09
> El `start` actual mezcla **evento** y **parámetros**. Lo separamos en una familia `event` con subtipos: **manual**, **page-open** y **custom**. El botón de ejecutar queda solo en los eventos; el resto de nodos no lo tiene. `start` se mantiene como alias de `manual` para no romper workflows existentes.
>
> Va en `modules/workspaces/workflows/` con una capa `events/` para registro y disparo. No hace falta tocar el manifiesto del workspace.

## Contexto / Problema

> [!info] Situación actual
> `StartNode` (`type: start`) declara a la vez el botón de ejecución, el `value` inicial, el `workflow` y los `inputs`. El motor exige un nodo `start` para ejecutar y el locator busca `type: start` con `workflow`.
>
> Las work pages solo ejecutan al pulsar el botón; no hay `onPageOpen`. Tampoco hay eventos programáticos ni nombres de evento. El snapshot se indexa por `runKey(path, params)`, sin el evento, así que dos eventos del mismo workflow podrían pisarse.

## Auditoría del flujo actual

| Pieza | Hoy | Cambio |
| --- | --- | --- |
| `nodes/types.ts` | `StartNode` | `EventNode` con `event: manual/page-open/custom`; `start` legado. |
| `nodes/parse.ts` | `case "start"` | `case "event"` + normalización de `start` a manual. |
| `engine/run.ts` | Exige `start`; emite `value` | Acepta cualquier evento; `runEvent`. |
| `engine/controller.ts` | `run(path, startId)` y `runKey(path, params)` | `runEvent(path, eventId)` y clave con evento. |
| `canvas/locator.ts` | Busca `type: start` | Busca `event` (y `start` legado); varios eventos por workflow. |
| `workpages/format.ts` | `start?: string` | `event?: string`, con alias `start`. |
| `workpages/view.ts` | Solo botón | `page-open` automático una vez por apertura. |
| `ui/card` | Botón en `start` | Botón solo en eventos manuales; page-open muestra estado. |
| `nodes/library.ts` | Un `start` | Familia `event` + subtipos. |

## Diseño propuesto

> [!tip] Modelo
> ```yaml
> type: event
> id: al-abrir
> event: page-open
> workflow: mi.workflow
> inputs: {}
> ```
>
> Subtipos MVP:
> - **`manual`**: botón en la tarjeta; equivale al `start` actual.
> - **`page-open`**: se dispara una vez al abrir la Work Page que lo referencia. La página es la fuente del evento; el nodo no hardcodea la ruta. Opcional `page` para restringirlo.
> - **`custom`**: `name` estable; se lanza desde comando/API/URI con parámetros.
>
> Futuro: `file-open`, `interval`, `schedule`. No entran en el MVP.

> [!warning] Semántica de page-open
> - Una vez por **apertura de vista/leaf**, no por cada re-render. La work page recrea tarjetas al renderizar, así que hace falta deduplicar por leaf + evento.
> - Si ya hay una ejecución activa del mismo evento, no se lanza otra.
> - Si falla, no reintenta en bucle; queda el error y el botón de reintentar.
> - Solo workflows de lectura: el motor ya rechaza tools de escritura. Aun así, page-open llama a Composio sin clic; debe ser explícito y documentado.
> - El botón manual sigue disponible para refrescar.

## Arquitectura física

> [!abstract] Dónde vive
> - `nodes/types.ts`, `nodes/parse.ts`, `nodes/library.ts`: `EventNode` y subtipos.
> - `engine/run.ts`: caso `event`; `engine/controller.ts`: `runEvent` y clave con evento.
> - `canvas/locator.ts`: índice de eventos con `workflow` + `event` + nombre.
> - `workflows/events/registry.ts`: eventos custom y resolución por nombre; sin duplicados.
> - `workpages/format.ts` y `view.ts`: `event` en la ref y auto-disparo `page-open`.
> - `ui/card`, `ui/inspector`: botón/estado y ajustes del evento.
>
> No se toca el manifiesto del workspace: los eventos viven en el `.workflow`.

## Riesgos

> [!warning] Riesgos
> - **Doble disparo** por re-render o pestañas duplicadas → dedup por leaf y guard de ejecución.
> - **Colisión de nombres custom** → registro único por bóveda; error claro.
> - **Page-open sin clic** → solo lectura, estado visible y consentimiento en la propia work page.
> - **Compatibilidad** → `start` sigue funcionando; migración suave y sin reescribir Canvas.
> - **Snapshots** → incluir evento en la clave para no mezclar resultados.

## Reparto por releases

> [!tip] Plan
> | Release | Fichas | Tema |
> | --- | --- | --- |
> | **0.6.0** ✅ | [[Documentación/Desarrollo/Backlog/Fichas/Familia event y evento manual|P72]] + [[Documentación/Desarrollo/Backlog/Fichas/Autoría y migración de eventos|P73]] | Núcleo `event` + manual, UI y compatibilidad con `start`. |
> | **0.6.1** ✅ | [[Documentación/Desarrollo/Backlog/Fichas/Evento page-open en work pages|P74]] | Auto-ejecución al abrir una work page, una vez por leaf. |
> | **0.6.2** ✅ | [[Documentación/Desarrollo/Backlog/Fichas/Eventos custom y comando de disparo|P75]] | Eventos con nombre, comando/API y parámetros. |
> | Sin fecha | [[Documentación/Desarrollo/Backlog/Fichas/Otros triggers de workflow|P76]] | `file-open`, `interval`, `schedule`; estudiar después. |

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Auditoría del `start` actual y de las work pages completada.
> - [x] Modelo de eventos y semántica de page-open decididos.
> - [x] Arquitectura física y compatibilidad definidas.
> - [x] Fichas P72–P76 creadas con releases.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar tipos, parser, motor, controlador, locator y work pages.
> - [x] Decidir familia, subtipos y alias de `start`.
> - [x] Definir page-open, custom y riesgos.
> - [x] Crear las fichas hijas.

## Verificación

> [!success] Antes de cerrar
> - [x] Cada ficha hija tiene alcance, criterios y release.
> - [x] El plan conserva compatibilidad con `start`.
> - [x] No hay cambios de código en esta revisión.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Familia event y evento manual|P72]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Autoría y migración de eventos|P73]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Evento page-open en work pages|P74]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Eventos custom y comando de disparo|P75]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Otros triggers de workflow|P76]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09
> Revisión hecha sin cambios de código. Se aprueban P72–P76 con el reparto 0.6.0 / 0.6.1 / 0.6.2 y el resto sin fecha. **P72–P75 implementadas y publicadas en 0.6.0–0.6.2.** P76 queda sin fecha.
