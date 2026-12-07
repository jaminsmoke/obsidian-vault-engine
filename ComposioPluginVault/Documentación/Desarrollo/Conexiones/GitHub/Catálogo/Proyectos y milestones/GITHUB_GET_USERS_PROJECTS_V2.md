---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_USERS_PROJECTS_V2"
nombre: "Proyectos v2 de un usuario"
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
  - "Proyectos v2 de un usuario"
---
# Proyectos v2 de un usuario

Tool `GITHUB_GET_USERS_PROJECTS_V2` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_USERS_PROJECTS_V2`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `projects: [5]` para `jaminsmoke`: los proyectos 12 (`Hibernation Harness`), 11 (`Personal Bar`), 10 (`PersonalHostel Identity`), 9 (`Personal Comander · Kanban`) y 8 (`Jarvis Skills · Kanban`).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los proyectos v2 de un usuario con su estado, número y visibilidad.

```composio
type: list
tool: GITHUB_GET_USERS_PROJECTS_V2
path: projects
label: Proyectos v2 de jaminsmoke
item: "{{title}}"
subtitle: "#{{number}} · {{state}}"
limit: 10
empty: Sin proyectos v2.
refresh: manual
args:
  username: jaminsmoke
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_GET_USERS_PROJECTS_V2
path: projects
label: Proyectos v2
limit: 10
empty: Sin proyectos.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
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
  per_page: 5
```
