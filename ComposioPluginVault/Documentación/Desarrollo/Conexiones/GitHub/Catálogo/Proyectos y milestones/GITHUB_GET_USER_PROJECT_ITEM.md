---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_USER_PROJECT_ITEM"
nombre: "Un item de proyecto de usuario"
familia: "Proyectos y milestones"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Un item de proyecto de usuario"
---
# Un item de proyecto de usuario

Tool `GITHUB_GET_USER_PROJECT_ITEM` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_USER_PROJECT_ITEM`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Datos verificados**: Item `325729630` del proyecto 12: el issue #1 «Definir el esquema formal de `.hhproject`», con `content_type: Issue` y sus valores de campo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Trae un item concreto de un proyecto v2 de usuario, con contenido, campos y fechas.

```composio
type: fields
tool: GITHUB_GET_USER_PROJECT_ITEM
label: Item del proyecto
refresh: open
ttl: 120
props:
  - path: content.title
    label: Título
  - path: content.number
    label: Número
    format: number
  - path: content_type
    label: Tipo
    format: badge
    map:
      Issue: green
      PullRequest: purple
      DraftIssue: gray
  - path: content.state
    label: Estado
  - path: created_at
    label: Añadido
    format: relative
  - path: content.html_url
    label: En GitHub
    format: link
args:
  username: jaminsmoke
  project_number: 12
  item_id: 325729630
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_GET_USER_PROJECT_ITEM
path: content.body
label: Descripción del item
format: line
refresh: manual
args:
  username: jaminsmoke
  project_number: 12
  item_id: 325729630
```
