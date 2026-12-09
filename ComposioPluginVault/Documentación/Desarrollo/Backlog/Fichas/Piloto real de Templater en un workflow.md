---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Investigación
esfuerzo: S
orden: 495
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Crear notas con Templater desde workflows]]"
propuesta: P67
origen: P63/P66; el nodo Templater solo se ha probado con tests y un workflow temporal
cssclasses:
  - backlog
---

# Piloto real de Templater en un workflow

## Contexto / Problema

> [!info] Situación actual
> P66 dejó el nodo `templater` con tests y una prueba temporal, pero **ningún workflow del producto lo usa**. El consentimiento de Templater ya promete crear notas desde plantillas; falta un caso real y repetible.
>
> Sin un paquete real no sabemos si el flujo encaja, si el contrato de placeholders es suficiente o si hace falta añadir/sobrescribir.

## Por qué importa

> [!warning] Impacto
> - Una integración sin ejemplo no se descubre ni se usa.
> - Los tests no miden la comodidad de autoría de la plantilla.
> - El piloto decide si el MVP «solo crear» es suficiente.

## Propuesta

> [!tip] Qué haremos
> Crear un paquete autocontenido en `Workspaces/Templater/Acta de reunión/`:
>
> - `workspace.json` con id `templater.acta-reunion`.
> - `Flujo.workflow`: inicio con un objeto (`titulo`, `fecha`, `proyecto`) → nodo `templater` → `return acta`.
> - `Plantilla.md`: acta con frontmatter, huecos y una fecha de Templater (`<% tp.date.now("YYYY-MM-DD") %>`).
> - `Acta de reunión.workpage`: botón para crear el acta y enseñar la ruta.
>
> La salida va a `Workspaces/Templater/Acta de reunión/Actas/`, sin tocar el resto de la bóveda. No llama a tools ni usa datos externos.
>
> El piloto no busca demostrar el mejor caso de negocio: busca validar el nodo, la plantilla y el contrato de placeholders en un flujo real.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Existe el paquete con manifiesto, workflow, plantilla y work page.
> - [x] El workflow crea un acta real con `{{item.*}}` y `<% tp.date.now() %>`.
> - [x] La work page ejecuta el workflow y muestra la ruta.
> - [x] La nota creada conserva frontmatter y secciones.
> - [x] La decisión **mantener / ajustar / retirar** queda escrita: **mantener**.
> - [x] `bun test`, `bun run build` y `bun run lint` siguen en verde.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Crear manifiesto, plantilla, workflow y work page.
> - [x] Ejecutar desde la work page y revisar la nota.
> - [x] Documentar el ejemplo en `docs/workflows.md`.
> - [x] Revisar fricción: crear basta; añadir/sobrescribir no hace falta todavía.
> - [x] Decidir y cerrar.

## Verificación

> [!success] Antes de cerrar
> - [x] Templater habilitado y con opt-in.
> - [x] La nota se crea en la carpeta del paquete.
> - [x] Los placeholders y la fecha de Templater se resuelven.
> - [x] No hay regresiones en el resto de workflows.
> - [x] Decisión registrada: mantener.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Crear notas con Templater desde workflows|P66]] — nodo.
> - [[Documentación/Desarrollo/Backlog/Fichas/Nuevas integraciones de Dataview y Templater|P63]] — revisión.
> - [[Documentación/Desarrollo/Backlog/Fichas/Piloto real de Dataview en un workflow|P61]] — piloto equivalente.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09
> **Paquete.** `Workspaces/Templater/Acta de reunión/` con `workspace.json`, `Plantilla.md`, `Flujo.workflow` y `Acta de reunión.workpage`.
>
> **Workflow.** Inicio con `{ titulo, fecha, proyecto }` → nodo `templater` → `return acta`. La plantilla se guarda en el propio paquete y la salida va a `Actas/`.
>
> **Ejecución real.**
> - Ruta creada: `Workspaces/Templater/Acta de reunión/Actas/2026-12-09 Revisión semanal.md`.
> - Contenido: frontmatter `tipo/fecha/proyecto`, título, secciones y `_Creado con Templater el 2026-12-09._`.
> - `{{item.*}}` y `<% tp.date.now("YYYY-MM-DD") %>` se resolvieron; `acta` terminó `done` con `count: 1`.
> - La work page ejecutó el workflow y mostró la ruta creada.
>
> **Decisión:** **mantener**. El MVP «solo crear» cubre el caso; añadir/sobrescribir no tiene demanda todavía. Las notas de prueba se borraron y el paquete queda como ejemplo reutilizable.
>
> **Verificación global.** 650 pass, 0 fail, 2 229 expectativas, 77 archivos. Build y lint en verde. Sin cambios de código de plugin; no fuerza release.
