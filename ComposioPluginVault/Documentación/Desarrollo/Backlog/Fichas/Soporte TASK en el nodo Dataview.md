---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 460
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Consolidar la integración con Dataview]]"
propuesta: P60
origen: P56; TASK queda fuera del MVP y es la consulta de bóveda más pedida
cssclasses:
  - backlog
---

# Soporte TASK en el nodo Dataview

## Contexto / Problema

> [!info] Situación actual
> El adaptador solo acepta `TABLE` y `LIST`. Una consulta `TASK` devuelve un `Grouping<SListItem>` de Dataview, no un array plano, y hoy se rechaza con «solo admite LIST y TABLE».
>
> Las tareas son uno de los usos más naturales de la bóveda: pendientes por tag, por nota o por fecha.

## Por qué importa

> [!warning] Impacto
> - Sin `TASK`, un workflow no puede usar pendientes de las notas como entrada.
> - El usuario tendría que convertir tareas a frontmatter o a listas manuales.
> - Es la mejora de más esfuerzo de P56, pero la que más amplía el caso de uso.

## Propuesta

> [!tip] Qué haremos
> - Aceptar `result.type === "task"` en `dataviewRows`.
> - Aplanar el `Grouping` recursivamente (`{ key, rows }`) y devolver una fila por tarea.
> - Contrato estable por tarea: `text`, `completed`, `path`, `line`, `tags`, `due` y `link` (ruta).
> - Respetar `limit` después de aplanar.
> - Normalizar enlaces y fechas con el mismo `plain()` del adaptador.
> - Documentar que el grupo (`GROUP BY`) no se conserva como columna; si hace falta, se añade después.
>
> Ejemplo:
>
> ```yaml
> type: dataview
> id: pendientes
> query: |-
>   TASK FROM "Notas"
>   WHERE !completed
>   SORT due ASC
> limit: 50
> ```

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `TASK` devuelve filas planas con el contrato acordado.
> - [x] Un `TASK` agrupado se aplana sin perder tareas.
> - [x] `limit` se aplica después de aplanar.
> - [x] Tareas con enlaces y fechas se normalizan como en `TABLE`.
> - [x] `TABLE` y `LIST` siguen igual.
> - [x] Hay tests con grupos anidados y con tareas sin `due`.
> - [x] `docs/workflows.md` documenta el contrato.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Definir el contrato de fila de tarea y documentarlo.
> - [x] Implementar el aplanado de `Grouping` en `dataviewRows`.
> - [x] Añadir la rama `task` y el límite posterior.
> - [x] Tests: grupo plano, grupo anidado, `limit`, enlaces y fechas.
> - [x] Verificar con una consulta `TASK` real en la bóveda.
> - [x] Publicar.

## Verificación

> [!success] Antes de cerrar
> - [x] Una consulta `TASK` real devuelve filas útiles en un workflow.
> - [x] `TABLE` y `LIST` no cambian.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.5.51 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — plan padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — nodo original.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].
> - API de Dataview: `TASK` devuelve `Grouping<SListItem>`; `SListItem` incluye `text`, `completed`, `path`, `line`, `tags` y `due`.

## Implementación

> [!example]- Cierre 2026-12-09 — 0.5.51
> **Adaptador.** `dataviewRows` acepta `type: "task"`, aplana `Grouping` (`{ key, rows }`) recursivamente y devuelve una fila por tarea con `text`, `completed`, `path`, `line`, `tags`, `due` y `link`. `limit` se aplica después de aplanar; `TABLE` y `LIST` no cambian.
>
> **Robustez.** Soporta grupos anidados, `DataArray` y evita ciclos en el agrupado. Las subtareas no se expanden; cada fila es una tarea de primer nivel.
>
> **Docs.** `docs/workflows.md` documenta `TASK` y su contrato.
>
> **Prueba real.** Consulta `TASK GROUP BY path LIMIT 2` con `limit: 3`: nodo `done`, 3 filas, con `text`, `completed`, `path`, `line`, `tags`, `due` y `link` correctos.
>
> **Verificación global.** 630 pass, 0 fail, 2 174 expectativas, 75 archivos. Build y lint en verde. `main.js` 481.8 kb.
