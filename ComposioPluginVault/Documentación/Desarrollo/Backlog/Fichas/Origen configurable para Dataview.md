---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: S
orden: 450
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Consolidar la integración con Dataview]]"
  - "[[Parámetros en consultas de Dataview]]"
propuesta: P58
origen: P56; `origin` siempre es el archivo .workflow y `this` no es predecible
cssclasses:
  - backlog
---

# Origen configurable para Dataview

## Contexto / Problema

> [!info] Situación actual
> El controlador ejecuta el nodo con `origin: execution.path`, es decir, siempre el archivo `.workflow`. Dataview usa ese origen para `this` y para resolver rutas relativas.
>
> En un panel lanzado desde una nota, lo natural es que `this` sea esa nota, no el workflow. En un workflow reutilizable, a veces interesa fijar una carpeta o nota concreta.

## Por qué importa

> [!warning] Impacto
> - `this` y las consultas relativas apuntan a un archivo `.workflow`, que Dataview no indexa como página.
> - Sin un origen explícito, el mismo workflow no se puede adaptar a la nota desde la que se ejecuta.
> - Es la pieza que completa la reutilización de P57.

## Propuesta

> [!tip] Qué haremos
> - Añadir `origin` opcional al nodo `dataview`: ruta de bóveda o link, con `{{input.x}}` resuelto por el helper de P57.
> - Precedencia: `origin` del nodo → origen de la ejecución → ruta del `.workflow`.
> - Propagar el origen de la ejecución desde `WorkflowController.run`: `RunOptions.origin`.
> - En un panel (`type: view`), pasar `ctx.sourcePath` como origen; en el botón del Canvas, el propio workflow.
> - Sin `origin`, todo sigue como hoy.
>
> No se valida que la ruta exista: Dataview acepta un origen aunque no esté indexado. Si no existe, la consulta decide. Se documenta que el valor esperado es una ruta de nota.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `origin` literal se pasa a Dataview.
> - [x] `origin: "{{input.nota}}"` se interpola y se pasa.
> - [x] Sin `origin`, el origen es la nota del panel o el `.workflow`.
> - [x] Un panel desde una nota usa esa nota como `this`.
> - [x] Hay tests del parser y del motor, y prueba real del controlador.
> - [x] `docs/workflows.md` explica la precedencia.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir `origin?: string` a `DataviewNode` y a `parse.ts`.
> - [x] Añadir `origin` a `RunOptions` y a `Execution`.
> - [x] Resolver la precedencia en el callback `dataview` del controlador.
> - [x] Pasar `ctx.sourcePath` desde el panel.
> - [x] Tests: literal, parámetro, defecto de panel y defecto de workflow.
> - [x] Documentar y publicar con P57.

## Verificación

> [!success] Antes de cerrar
> - [x] El mismo workflow consulta `this` distinto según la nota del panel.
> - [x] Un `origin` inválido no rompe el resto del workflow.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.5.50 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — plan padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Parámetros en consultas de Dataview|P57]] — interpolación previa.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — nodo original.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.5.50
> **Nodo y parser.** `origin?: string` en `DataviewNode` y `parse.ts`; `{{input.x}}` se interpola con el helper de P57. Un wikilink (`[[Nota#Sección|alias]]`) se normaliza a la ruta del archivo.
>
> **Ejecución.** `RunOptions.origin` y `Execution.origin` con precedencia `origin` del nodo → origen de la ejecución → ruta del `.workflow`. El panel pasa `ctx.sourcePath`; el botón del Canvas usa el defecto.
>
> **Docs.** `docs/workflows.md` explica `origin`, la precedencia y `{{input.*}}`.
>
> **Prueba real.** Workflow con dos nodos `dataview`: uno con `origin: "{{input.nota}}"` y otro sin `origin`, ejecutado con `origin` = otra nota. Resultado: el primero devuelve `origen: …/Consolidar la integración con Dataview.md`; el segundo, `origen: …/Evaluar Dataview y Templater frente a hacerlo nosotros.md`. Los cinco nodos `done`.
>
> **Verificación global.** 626 pass, 0 fail, 2 165 expectativas, 75 archivos. Build y lint en verde. `main.js` 477.9 kb.
