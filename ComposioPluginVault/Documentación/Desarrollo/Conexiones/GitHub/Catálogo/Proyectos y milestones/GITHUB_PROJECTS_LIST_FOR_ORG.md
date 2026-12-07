---
tags:
  - composio
  - github-tool
slug: "GITHUB_PROJECTS_LIST_FOR_ORG"
nombre: "Proyectos v2 de la organización (variante)"
familia: "Proyectos y milestones"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - list
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Proyectos v2 de la organización (variante)"
---
# Proyectos v2 de la organización (variante)

Tool `GITHUB_PROJECTS_LIST_FOR_ORG` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PROJECTS_LIST_FOR_ORG`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: `details: [1]` en `SiberIA-Solutions`: `dehesaPlatform`, privado, abierto, actualizado el 2026-10-18.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los proyectos v2 de la organización con descripción corta y propietario.

```composio
type: table
tool: GITHUB_PROJECTS_LIST_FOR_ORG
path: details
label: Proyectos de SiberIA-Solutions
limit: 10
empty: Sin proyectos.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
  - label: Descripción
    path: short_description
    format: line
  - label: Estado
    path: state
  - label: Actualizado
    path: updated_at
    format: relative
args:
  org: SiberIA-Solutions
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_PROJECTS_LIST_FOR_ORG
path: details
label: Proyectos
item: "{{title}}"
subtitle: "{{short_description}}"
limit: 10
empty: Sin proyectos.
refresh: manual
args:
  org: SiberIA-Solutions
  per_page: 5
```
