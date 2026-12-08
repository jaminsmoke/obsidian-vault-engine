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
> **En curso.** Parte 1 en 0.5.19 · Parte 2 (tree + crear) en 0.5.20 · **0.5.21** corrige la etiqueta `workspace` en cada carpeta de paquete (detección de manifiesto + repintado al expandir).
>
> Decisiones:
> - **family** (*familia*); manifiesto `workspace.json`
> - Base: **`.base` nativa** declarada en el manifiesto
> - Etiquetas en el explorador: `workspaces` (raíz) · `family` · `workspace`
> - Protección blanda: solo carpetas con manifiesto son paquetes; archivos sueltos bajo la raíz/family se ignoran; comando **Crear workspace…**
> - Paneles en `Paneles/` (sin absorber aún)

## Contexto / Problema

> [!info] Situación
> Los paquetes viven en `Workspaces/<family?>/<workspace>/` con `workspace.json`. Sin marcas en el árbol, la raíz se confunde con una carpeta normal; sin camino de creación guiada, cualquiera puede meter notas sueltas en `Workspaces/`.

## Por qué importa

> [!warning] Impacto
> Delimita visualmente raíz / family / workspace y empuja a crear paquetes por el comando (Obsidian no permite bloquear del todo el alta manual de archivos).

## Propuesta

> [!tip] Layout + tree + protección
>
> 1. Plano: `Workspaces/<workspace>/`
> 2. Family: `Workspaces/<family>/<workspace>/`
>
> | Carpeta | Criterio | Etiqueta tree |
> | --- | --- | --- |
> | Raíz | `Workspaces/` | `workspaces` |
> | Family | profundidad 1, sin `workspace.json` | `family` |
> | Workspace | profundidad 1–2 **con** `workspace.json` | `workspace` |
>
> **Protección (blando):** el plugin no trata como paquete lo que cuelga suelto de la raíz o de una family. Creación recomendada: comando **Crear workspace…** (asegura `workspace.json` + `Flujo.workflow` mínimo).
>
> Campos del manifiesto: `composioWorkspaceVersion`, `id`, `title`, `family?`, `workflow`, `workpage?`, `base?`.

## Fallos e incomodidades previstas

> [!warning] Riesgos
> - Obsidian sigue permitiendo crear notas a mano en `Workspaces/` → quedan «sueltas» (ignoradas)
> - Etiquetas del tree dependen del DOM del explorador (repintado en create/rename/layout)
> - Ids duplicados; wikilinks viejos a `Workflows/`

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Contrato documentado (family + `workspace.json` + Base nativa)
> - [x] Reconocimiento en locator / publicación
> - [x] Ejemplos migrados bajo `Workspaces/`
> - [x] Docs + tests del contrato
> - [x] Etiquetas `workspaces` / `family` / `workspace` en el file explorer
> - [x] Comando **Crear workspace…** y raíz asegurada
> - [x] Archivos sueltos bajo raíz/family clasificados como loose (ignorados por el motor)
> - [ ] Probado en Obsidian con 0.5.21 (etiquetas raíz / family / workspace)

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Parte 1: contrato, código, migración, 0.5.19
> - [x] Parte 2: tree labels + crear workspace + protección blanda
> - [x] Tests, docs, bump 0.5.20–0.5.21
> - [ ] Verificar en Obsidian (badge en cada workspace) y cerrar ficha

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [ ] Probado en Obsidian (etiquetas + crear workspace)
> - [x] Docs / changelog (0.5.21)
> - [x] Family no ejecuta; solo carpetas con manifiesto publican

## Documentación / Enlaces

> [!note] Enlaces
> [[Work page - elementos de página insertables]] · [[Extensión .workflow para workflows]] · [[Work page - página de herramienta con workflows]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]
>
> `Workspaces/GitHub/Repositorios sin actividad/` · `Workspaces/GitHub/Archivados/`

## Implementación

> [!example]- En curso 2026-12-08 · 0.5.21
>
> ### Resumen de lo implementado
> Parte 1–2 + fix: manifiesto por árbol de carpetas y MutationObserver para etiquetar cada workspace al expandir.
>
> ### Pendiente / seguimiento
> Probar 0.5.21 en Obsidian y cerrar.
>
> ### Fecha de cierre y versión
