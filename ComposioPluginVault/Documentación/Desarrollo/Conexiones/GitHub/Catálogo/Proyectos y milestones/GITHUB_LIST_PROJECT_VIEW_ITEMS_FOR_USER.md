---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PROJECT_VIEW_ITEMS_FOR_USER"
nombre: "Items de una vista de usuario"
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
  - "Items de una vista de usuario"
---
# Items de una vista de usuario

Tool `GITHUB_LIST_PROJECT_VIEW_ITEMS_FOR_USER` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PROJECT_VIEW_ITEMS_FOR_USER`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `items: [5]` en la vista 1 (`View 1`, `TABLE_LAYOUT`) del proyecto 12; los mismos 5 items que el listado sin vista.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los items de una vista concreta de un proyecto v2 de usuario.

```composio
type: list
tool: GITHUB_LIST_PROJECT_VIEW_ITEMS_FOR_USER
path: items
label: Vista 1 del proyecto
item: "{{content.title}}"
subtitle: "#{{content.number}} · {{content.state}}"
link: "{{content.html_url}}"
limit: 10
empty: Vista sin items.
refresh: manual
args:
  username: jaminsmoke
  project_number: 12
  view_number: 1
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_LIST_PROJECT_VIEW_ITEMS_FOR_USER
path: items
label: Items de la vista
link: "{{content.html_url}}"
limit: 10
empty: Sin items.
refresh: manual
columns:
  - label: "#"
    path: content.number
  - label: Título
    path: content.title
    link: true
    format: line
  - label: Estado
    path: content.state
  - label: Añadido
    path: created_at
    format: relative
args:
  username: jaminsmoke
  project_number: 12
  view_number: 1
  per_page: 5
```
