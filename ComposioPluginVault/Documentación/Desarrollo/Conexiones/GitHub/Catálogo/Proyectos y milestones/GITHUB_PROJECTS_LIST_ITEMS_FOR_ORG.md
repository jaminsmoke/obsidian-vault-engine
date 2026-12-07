---
tags:
  - composio
  - github-tool
slug: "GITHUB_PROJECTS_LIST_ITEMS_FOR_ORG"
nombre: "Items de un proyecto de organización (variante)"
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
  - "Items de un proyecto de organización (variante)"
---
# Items de un proyecto de organización (variante)

Tool `GITHUB_PROJECTS_LIST_ITEMS_FOR_ORG` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PROJECTS_LIST_ITEMS_FOR_ORG`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `details: [5]` en el proyecto 1; el primero es el issue #570 de Fénix, con `item_url` que termina en `items/252531376`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los items de un proyecto v2 de organización, con contenido y campos.

```composio
type: list
tool: GITHUB_PROJECTS_LIST_ITEMS_FOR_ORG
path: details
label: Items de dehesaPlatform
item: "{{content.title}}"
subtitle: "#{{content.number}} · {{content_type}}"
link: "{{content.html_url}}"
limit: 10
empty: Proyecto sin items.
refresh: manual
args:
  org: SiberIA-Solutions
  project_number: 1
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_PROJECTS_LIST_ITEMS_FOR_ORG
path: details
label: Items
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
  - label: Tipo
    path: content_type
  - label: Añadido
    path: created_at
    format: relative
args:
  org: SiberIA-Solutions
  project_number: 1
  per_page: 5
```
