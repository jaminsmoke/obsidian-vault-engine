---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 220
creado: 2026-12-08
cerrado: 2026-12-08
version: 0.5.17
depende_de:
  - "[[Extensión .workflow para workflows]]"
  - "[[Parametrizar workflows desde las notas]]"
  - "[[Llamar a un workflow desde otro Canvas]]"
propuesta: P19
origen: Diseño workflows propios 2026-12-08
cssclasses:
  - backlog
---

# Work page: página de herramienta con workflows

> [!note] Cierre 2026-12-08
> Contenedor mínimo entregado (`.workpage` + vista + ejemplo). Formato JSON vs Markdown: **dual** ([[Work page - elementos de página insertables]], 0.5.18). Presentación V1 en [[Work page V1 - bloques de presentación]]. Alta desde el árbol del workspace: [[Workspace - crear work page desde el árbol]]. Ejemplo canónico del vault: [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]].

## Contexto / Problema

> [!info] Situación al diseñar (histórico)
> Una «herramienta» compuesta se repartía entre archivos `.workflow` / `.canvas` bajo la raíz antigua `Workflows/`, paneles markdown con bloques `composio-workflow` y notas con bloques `composio` sueltos.

## Por qué importa

> [!warning] Impacto
> Un tipo de documento dedicado separa página de herramienta y flujo.

## Propuesta

> [!tip] Qué haremos
> Extensión `.workpage`, vista del plugin, refs a workflows por id. Sin migrar paneles `.md` en esta ficha.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Existe un tipo de documento del plugin que agrupa uno o más workflows.
> - [x] Se distingue en la UI qué es del workflow y qué es de la página.
> - [x] No rompe notas `composio` ni paneles actuales.
> - [x] Nombre/extensión documentados (provisional: Work page / `.workpage`).
> - [x] Ejemplo en la bóveda.
> - [x] Tests de parseo.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Acordar nombre, extensión y modelo provisional.
> - [x] Alinear con `.workflow`.
> - [x] Registrar extensión y vista mínima.
> - [x] Separar chrome de página vs tarjetas de workflow.
> - [ ] Migración opcional desde paneles → seguimiento en ítems nuevos.
> - [x] Docs mínimas / release-notes.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian *(prototipo 0.5.16+; V1 gemelos en 0.5.17)*
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad *(sin JS en vault)*

## Documentación / Enlaces

> [!note] Enlaces
> [[Extensión .workflow para workflows]] · [[Work page V1 - bloques de presentación]] · [[Work page - elementos de página insertables]]

## Implementación

> [!example]- Cerrado 2026-12-08 · 0.5.16 / 0.5.17
>
> ### Resumen
> `.workpage`, parse/serialize, vista con tarjetas de panel, ejemplo y gemelos V1.
>
> ### Pendiente / seguimiento
> Dual Markdown/JSON cerrado en [[Work page - elementos de página insertables]]. Contenedor carpeta → [[Workspace - paquete de herramienta]]. Mejoras de `.workflow` en ítem aparte.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.17
