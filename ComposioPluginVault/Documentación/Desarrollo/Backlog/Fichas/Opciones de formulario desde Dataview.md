---
estado: Por hacer
prioridad: Media
area: Bloques
tipo: Mejora
esfuerzo: M
orden: 480
creado: 2026-12-09
depende_de:
  - "[[Nuevas integraciones de Dataview y Templater]]"
propuesta: P64
origen: P63; un select de formulario solo puede cargar opciones desde una tool
cssclasses:
  - backlog
---

# Opciones de formulario desde Dataview

## Contexto / Problema

> [!info] Situación actual
> Un campo `select` de un bloque `form` carga opciones con `optionsFrom`, pero hoy solo admite `tool`: ejecuta una tool de lectura y mapea `path`/`labelPath`/`valuePath`.
>
> No se puede elegir una nota, un proyecto o un tag de la bóveda sin duplicarlo en una tool o escribirlo a mano.

## Por qué importa

> [!warning] Impacto
> - Los formularios que crean issues, eventos o notas necesitan valores de la bóveda.
> - Mantener listas manuales se desincroniza con las notas reales.
> - Es un uso de Dataview que no duplica su render: usa la consulta como **fuente de datos**.

## Propuesta

> [!tip] Qué haremos
> - Ampliar `ComposioFormOptionsSource` con una rama `dataview`:
>
> ```yaml
> fields:
>   - key: proyecto
>     type: select
>     optionsFrom:
>       dataview:
>         query: LIST FROM #proyecto
>         valuePath: File
>         labelPath: File
>         limit: 50
> ```
>
> - En `loadDynamicOptions`, si hay `source.dataview`, ejecutar `runDataviewQuery` con el consentimiento y `origin` de la nota del bloque.
> - Mapear filas a opciones con `valuePath`/`labelPath`; si falta `valuePath`, usar `value`, `File` o `path` en ese orden.
> - Deduplicar, mostrar estado con el número de opciones y error local si Dataview no está disponible.
> - `limit` por defecto 50, máximo 200.
> - Sin escrituras: solo lectura de la bóveda.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Un `select` con `optionsFrom.dataview` carga opciones reales.
> - [ ] `valuePath` y `labelPath` funcionan con `LIST`, `TABLE` y `TASK`.
> - [ ] Sin opt-in o sin Dataview, el error se queda en el campo.
> - [ ] Las opciones se deduplican y respetan `limit`.
> - [ ] Hay tests del mapeo de filas a opciones.
> - [ ] `docs/usage.md` documenta el ejemplo.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Extender el tipo `ComposioFormOptionsSource`.
> - [ ] Añadir el mapeo puro filas → opciones y sus tests.
> - [ ] Implementar la rama Dataview en `loadDynamicOptions`.
> - [ ] Probar en Obsidian con un formulario real.
> - [ ] Documentar y publicar con P65.

## Verificación

> [!success] Antes de cerrar
> - [ ] Un formulario real elige una nota de la bóveda y la usa en una tool.
> - [ ] Los formularios con `optionsFrom.tool` siguen igual.
> - [ ] Build, lint y tests en verde.
> - [ ] Release 0.5.53 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Nuevas integraciones de Dataview y Templater|P63]] — revisión padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — adaptador.
> - [[Documentación/Desarrollo/Backlog/Fichas/Probar consultas de Dataview desde el inspector|P65]] — misma release.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
