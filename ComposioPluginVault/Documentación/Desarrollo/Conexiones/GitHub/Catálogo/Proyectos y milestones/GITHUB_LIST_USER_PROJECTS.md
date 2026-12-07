---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_USER_PROJECTS"
nombre: "Proyectos de un usuario (clásicos)"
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
  - "Proyectos de un usuario (clásicos)"
---
# Proyectos de un usuario (clásicos)

Tool `GITHUB_LIST_USER_PROJECTS` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_USER_PROJECTS`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: `root: [5]` para `jaminsmoke`, con los proyectos 12 a 8; el primero es `Hibernation Harness` (`PVT_kwHOBM87Yc4BuNC0`).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los proyectos del usuario por la API clásica, que sigue devolviendo los v2 en `root`.

```composio
type: table
tool: GITHUB_LIST_USER_PROJECTS
path: root
label: Proyectos de jaminsmoke
link: "{{html_url}}"
limit: 10
empty: Sin proyectos.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Nombre
    path: name
    link: true
  - label: Estado
    path: state
  - label: Público
    path: public
    format: boolean
  - label: Actualizado
    path: updated_at
    format: relative
args:
  username: jaminsmoke
  state: open
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_USER_PROJECTS
path: root
label: Proyectos
item: "{{name}}"
subtitle: "#{{number}} · {{state}}"
link: "{{html_url}}"
limit: 10
empty: Sin proyectos.
refresh: manual
args:
  username: jaminsmoke
  state: open
  per_page: 5
```
