---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 460
creado: 2026-12-09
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
> - [ ] `TASK` devuelve filas planas con el contrato acordado.
> - [ ] Un `TASK` agrupado se aplana sin perder tareas.
> - [ ] `limit` se aplica después de aplanar.
> - [ ] Tareas con enlaces y fechas se normalizan como en `TABLE`.
> - [ ] `TABLE` y `LIST` siguen igual.
> - [ ] Hay tests con grupos anidados y con tareas sin `due`.
> - [ ] `docs/workflows.md` documenta el contrato.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Definir el contrato de fila de tarea y documentarlo.
> - [ ] Implementar el aplanado de `Grouping` en `dataviewRows`.
> - [ ] Añadir la rama `task` y el límite posterior.
> - [ ] Tests: grupo plano, grupo anidado, `limit`, enlaces y fechas.
> - [ ] Verificar con una consulta `TASK` real en la bóveda.
> - [ ] Publicar.

## Verificación

> [!success] Antes de cerrar
> - [ ] Una consulta `TASK` real devuelve filas útiles en un workflow.
> - [ ] `TABLE` y `LIST` no cambian.
> - [ ] Build, lint y tests en verde.
> - [ ] Release 0.5.51 publicada (o 0.5.52 si crece).

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — plan padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — nodo original.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].
> - API de Dataview: `TASK` devuelve `Grouping<SListItem>`; `SListItem` incluye `text`, `completed`, `path`, `line`, `tags` y `due`.

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
