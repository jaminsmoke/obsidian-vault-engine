---
estado: En curso
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 250
creado: 2026-12-08
depende_de:
  - "[[Work page - elementos de página insertables]]"
  - "[[Extensión .workflow para workflows]]"
  - "[[Work page - página de herramienta con workflows]]"
propuesta: P22
origen: Comparación workpage dual 2026-12-08
cssclasses:
  - backlog
---

# Workspace: paquete de herramienta

> [!note] Arranque 2026-12-08
> **En curso.** Contrato aplicado en código y vault de ejemplo. Pendiente: probar en Obsidian con **0.5.19** y cerrar la ficha.
>
> Decisiones:
> - **family** (*familia*); manifiesto `workspace.json`
> - Base: **`.base` nativa** declarada en el manifiesto
> - Work page principal en manifiesto; gemelos V1 como archivos extra
> - Raíz `Workspaces/`; `Workflows/` ya no es raíz de paquetes
> - Paneles en `Paneles/` (sin absorber aún)

## Contexto / Problema

> [!info] Situación
> Los paquetes viven en `Workspaces/<family?>/<workspace>/` con `workspace.json`. El locator y la publicación solo actúan ahí.

## Por qué importa

> [!warning] Impacto
> Delimita workspace vs family vs carpeta normal sin heurísticas frágiles.

## Propuesta

> [!tip] Layout
>
> 1. Plano: `Workspaces/<workspace>/`
> 2. Family: `Workspaces/<family>/<workspace>/`
>
> | Carpeta | Criterio |
> | --- | --- |
> | Family | profundidad 1, sin `workspace.json` |
> | Workspace | profundidad 1–2 **con** `workspace.json` |
>
> Campos del manifiesto: `composioWorkspaceVersion`, `id`, `title`, `family?`, `workflow`, `workpage?`, `base?`.

## Fallos e incomodidades previstas

> [!warning] Riesgos
> - `.workflow` en family sin manifiesto → ignorado
> - Ids duplicados; wikilinks viejos a `Workflows/`
> - Carpetas confiables de modo seguro: actualizar a `Workspaces` si hacía falta

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Contrato documentado (family + `workspace.json` + Base nativa)
> - [x] Reconocimiento en locator / publicación
> - [x] Ejemplos migrados: `Workspaces/GitHub/Repositorios sin actividad/`, `…/Archivados/`
> - [x] Docs (`Workflows en Canvas`) + tests (`workspace-format`)
> - [x] Sin JS/TS en documentos del workspace
> - [ ] Probado en Obsidian con 0.5.19

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Decisiones + ficha En curso
> - [x] Módulo `src/workflows/workspace/` + locator + vault
> - [x] Migrar ejemplos y refs
> - [x] Tests, docs, bump 0.5.19
> - [ ] Verificar en Obsidian y cerrar ficha

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [ ] Probado en Obsidian
> - [x] Docs / changelog (0.5.19)
> - [x] Family no ejecuta; solo carpetas con manifiesto publican

## Documentación / Enlaces

> [!note] Enlaces
> [[Work page - elementos de página insertables]] · [[Extensión .workflow para workflows]] · [[Work page - página de herramienta con workflows]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]
>
> `Workspaces/GitHub/Repositorios sin actividad/` · `Workspaces/GitHub/Archivados/`

## Implementación

> [!example]- En curso 2026-12-08 · 0.5.19
>
> ### Resumen de lo implementado
> `workspace.json`, locator bajo `Workspaces/`, publicación solo en workspace válido, migración de ejemplos, docs y tests.
>
> ### Pendiente / seguimiento
> Probar en Obsidian tras actualizar el plugin; luego cerrar ficha.
>
> ### Fecha de cierre y versión
