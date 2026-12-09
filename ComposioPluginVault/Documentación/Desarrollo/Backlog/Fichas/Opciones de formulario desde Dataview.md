---
estado: Hecho
prioridad: Media
area: Bloques
tipo: Mejora
esfuerzo: M
orden: 480
creado: 2026-12-09
cerrado: 2026-12-09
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
> - [x] Un `select` con `optionsFrom.dataview` carga opciones reales.
> - [x] `valuePath` y `labelPath` funcionan con `LIST`, `TABLE` y `TASK`.
> - [x] Sin opt-in o sin Dataview, el error se queda en el campo.
> - [x] Las opciones se deduplican y respetan `limit`.
> - [x] Hay tests del mapeo de filas a opciones.
> - [x] `docs/usage.md` documenta el ejemplo.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Extender el tipo `ComposioFormOptionsSource`.
> - [x] Añadir el mapeo puro filas → opciones y sus tests.
> - [x] Implementar la rama Dataview en `loadDynamicOptions`.
> - [x] Probar en Obsidian con un formulario real.
> - [x] Documentar y publicar con P65.

## Verificación

> [!success] Antes de cerrar
> - [x] Un formulario real carga las opciones de la bóveda en el select.
> - [x] Los formularios con `optionsFrom.tool` siguen igual.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.5.53 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Nuevas integraciones de Dataview y Templater|P63]] — revisión padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — adaptador.
> - [[Documentación/Desarrollo/Backlog/Fichas/Probar consultas de Dataview desde el inspector|P65]] — misma release.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.5.53
> **Tipo y mapeo.** `ComposioFormOptionsSource` admite `dataview` y el mapeo vive en `form/options.ts` (`dataviewFormOptions`): usa `valuePath`/`labelPath`, o por defecto `value`, `File` o `path`; deduplica y descarta filas vacías.
>
> **Formulario.** `loadDynamicOptions` ejecuta `runDataviewQuery` con `origin` de la nota del bloque y `limit` (50 por defecto, máximo 200); el error se queda en el estado del campo.
>
> **Prueba real.** Un formulario con `TABLE file.mtime FROM "…/Fichas" LIMIT 5` y `valuePath: File` cargó 5 opciones; el select mostró las rutas y el estado «5 opciones».
>
> **Verificación global.** 637 pass, 0 fail, 2 189 expectativas, 76 archivos. Build y lint en verde. `main.js` 485.5 kb.
