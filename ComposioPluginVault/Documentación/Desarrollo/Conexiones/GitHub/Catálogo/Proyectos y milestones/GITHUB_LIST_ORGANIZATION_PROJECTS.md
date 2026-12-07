---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORGANIZATION_PROJECTS"
nombre: "Proyectos v2 de una organización"
familia: "Proyectos y milestones"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - table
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
  - "Proyectos v2 de una organización"
---
# Proyectos v2 de una organización

Tool `GITHUB_LIST_ORGANIZATION_PROJECTS` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORGANIZATION_PROJECTS`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `projects: [1]` y `totalCount: 1` en `SiberIA-Solutions`: el proyecto 1 `dehesaPlatform`, privado, con 59 items.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los proyectos v2 de la organización, filtrables con `q`.

```composio
type: list
tool: GITHUB_LIST_ORGANIZATION_PROJECTS
path: projects
label: Proyectos de SiberIA-Solutions
item: "{{title}}"
subtitle: "#{{number}} · {{closed}}"
link: "{{url}}"
limit: 10
empty: Sin proyectos en la organización.
refresh: manual
args:
  org: SiberIA-Solutions
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_LIST_ORGANIZATION_PROJECTS
path: projects
label: Proyectos de la organización
link: "{{url}}"
limit: 10
empty: Sin proyectos.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
  - label: Público
    path: public
    format: boolean
  - label: Actualizado
    path: updatedAt
    format: relative
args:
  org: SiberIA-Solutions
  per_page: 5
```
