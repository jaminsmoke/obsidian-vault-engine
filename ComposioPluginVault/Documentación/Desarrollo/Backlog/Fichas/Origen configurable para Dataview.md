---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: S
orden: 450
creado: 2026-12-09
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
> - [ ] `origin` literal se pasa a Dataview.
> - [ ] `origin: "{{input.nota}}"` se interpola y se pasa.
> - [ ] Sin `origin`, el origen es la nota del panel o el `.workflow`.
> - [ ] Un panel desde una nota usa esa nota como `this`.
> - [ ] Hay tests del parser y del controlador.
> - [ ] `docs/workflows.md` explica la precedencia.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Añadir `origin?: string` a `DataviewNode` y a `parse.ts`.
> - [ ] Añadir `origin` a `RunOptions` y a `Execution`.
> - [ ] Resolver la precedencia en el callback `dataview` del controlador.
> - [ ] Pasar `ctx.sourcePath` desde el panel.
> - [ ] Tests: literal, parámetro, defecto de panel y defecto de workflow.
> - [ ] Documentar y publicar con P57.

## Verificación

> [!success] Antes de cerrar
> - [ ] El mismo workflow consulta `this` distinto según la nota del panel.
> - [ ] Un `origin` inválido no rompe el resto del workflow.
> - [ ] Build, lint y tests en verde.
> - [ ] Release 0.5.50 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — plan padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Parámetros en consultas de Dataview|P57]] — interpolación previa.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — nodo original.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
