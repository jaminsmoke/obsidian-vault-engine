---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 240
creado: 2026-12-08
cerrado: 2026-12-08
version: 0.5.18
depende_de:
  - "[[Work page - página de herramienta con workflows]]"
  - "[[Work page V1 - bloques de presentación]]"
propuesta: P21
origen: Cierre work page V1 2026-12-08
cssclasses:
  - backlog
---

# Work page: elementos de página insertables

> [!note] Cierre 2026-12-08
> **Formatos compatibles (dual):** `.workpage` admite JSON (protocolo tipado) y Markdown (render Obsidian + bloques `composio` / `composio-workflow`). La vista detecta por contenido.
>
> **Nombre provisional de las piezas:** *elementos* de work page (no «bloques» de tool ni «layers»). Catálogo V1: `header`, `section`, `workflow`. En Markdown además caben callouts, imágenes, wikilinks y bloques `composio` de tools.
>
> **Inserción:** camino documentado = editar el `.workpage` (JSON o MD). UI de inserción aplazada a después de [[Workspace - paquete de herramienta]] (hace falta el contenedor estable antes de inventar el menú).
>
> Gemelos: `Herramienta.v1-json.workpage`, `Herramienta.v1-md.workpage` (ambos `.workpage` desde 0.5.18).

## Contexto / Problema

> [!info] Situación actual
> Había que comparar formatos con la misma extensión, ver limitaciones reales y no dejar la decisión a medias. La inserción desde UI no debía bloquear el cierre si el camino manual queda escrito.

## Por qué importa

> [!warning] Impacto
> Sin decisión de formato ni catálogo nombrado, cada mejora de presentación era ad hoc. Con dual + elementos V1 documentados, el siguiente paso estructural es el workspace.

## Propuesta

> [!tip] Qué hicimos
> - Extensión única `.workpage` con detección JSON/Markdown.
> - Decisión: **ambos formatos compatibles** (no elegir uno solo ahora).
> - Nombre provisional **elementos**; catálogo V1 documentado.
> - Gemelo MD enriquecido con `fields` / `timeline` para mostrar lo que JSON V1 aún no tipa.
> - Inserción UI fuera de alcance de este cierre → workspace primero.

## Ideas abiertas (seguimiento)

> [!question] Fuera de este cierre
> - Nombre definitivo de las piezas (si «elementos» no cuaja).
> - UI / comandos para insertar elementos sin editar a mano → tras [[Workspace - paquete de herramienta]].
> - Extender el protocolo JSON para tipar más de lo que hoy solo vive en Markdown.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Ambos gemelos usan `.workpage` y la vista los distingue.
> - [x] El gemelo Markdown muestra más tipos (bloques `composio`) para comparar limitaciones.
> - [x] Nombre y catálogo de elementos documentados (`elementos`: header, section, workflow).
> - [x] Decisión de formato escrita: dual / compatibles bajo `.workpage`.
> - [x] Camino de inserción documentado (edición del archivo; UI aplazada).
> - [x] Tests y release 0.5.18; prueba en Obsidian con la build de comunidad.
> - [x] No introduce JS/TS en el documento.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Renombrar gemelo MD a `.workpage` y soporte dual en la vista.
> - [x] Enriquecer gemelo MD con bloques `composio` de tools.
> - [x] Comparar y decidir: formatos compatibles.
> - [x] Documentar nombre/catálogo y camino de inserción.
> - [x] Abrir [[Workspace - paquete de herramienta]] para el nivel carpeta + Base.
> - [x] Release 0.5.18.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian *(gemelos con 0.5.18)*
> - [x] Docs / changelog
> - [x] Revisión de seguridad (sin JS en vault; banner solo vault en JSON)

## Documentación / Enlaces

> [!note] Enlaces
> [[Work page - página de herramienta con workflows]] · [[Work page V1 - bloques de presentación]] · [[Workspace - paquete de herramienta]]
>
> Gemelos: `Herramienta.v1-json.workpage`, `Herramienta.v1-md.workpage`

## Implementación

> [!example]- Cerrado 2026-12-08 · 0.5.18
>
> ### Resumen
> Dual JSON/Markdown en `.workpage`; elementos V1 nombrados; gemelo MD con más tipos; inserción UI aplazada tras workspace.
>
> ### Limitaciones conscientes
> JSON V1 no tipa bloques `composio` de tools; Markdown sí. Sin menú de inserción todavía.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.18
