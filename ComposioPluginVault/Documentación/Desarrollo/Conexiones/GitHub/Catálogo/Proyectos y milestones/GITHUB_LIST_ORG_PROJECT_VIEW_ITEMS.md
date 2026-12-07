---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORG_PROJECT_VIEW_ITEMS"
nombre: "Items de una vista de organización"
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
  - "Items de una vista de organización"
---
# Items de una vista de organización

Tool `GITHUB_LIST_ORG_PROJECT_VIEW_ITEMS` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORG_PROJECT_VIEW_ITEMS`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `items: [5]` en la vista 1 del proyecto 1 de `SiberIA-Solutions`; el primero es el issue #570 «✅ Fénix: evaluar tareas completas y comparar modelos en el modo único».

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los items de una vista concreta de un proyecto v2 de organización, con cursor para paginar.

```composio
type: list
tool: GITHUB_LIST_ORG_PROJECT_VIEW_ITEMS
path: items
label: Vista Kamban de dehesaPlatform
item: "{{content.title}}"
subtitle: "#{{content.number}} · {{content_type}}"
link: "{{content.html_url}}"
limit: 10
empty: Vista sin items.
refresh: manual
args:
  org: SiberIA-Solutions
  project_number: 1
  view_number: 1
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_LIST_ORG_PROJECT_VIEW_ITEMS
path: items
label: Items de la vista
link: "{{content.html_url}}"
limit: 10
empty: Vista sin items.
refresh: manual
columns:
  - label: "#"
    path: content.number
  - label: Título
    path: content.title
    link: true
    format: line
  - label: Tipo
    path: content_type
  - label: Estado
    path: content.state
  - label: Añadido
    path: created_at
    format: relative
args:
  org: SiberIA-Solutions
  project_number: 1
  view_number: 1
  per_page: 5
```
