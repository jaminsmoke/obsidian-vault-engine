---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PROJECT_FIELDS_FOR_USER"
nombre: "Campos de un proyecto de usuario"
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
  - "Campos de un proyecto de usuario"
---
# Campos de un proyecto de usuario

Tool `GITHUB_LIST_PROJECT_FIELDS_FOR_USER` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PROJECT_FIELDS_FOR_USER`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: `fields: [10]` en el proyecto 12: `Title` (`title`), `Assignees` (`assignees`), `Status` (`single_select`), `Labels`, `Linked pull requests`, `Milestone` y cuatro más.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los campos de un proyecto v2 de usuario con su tipo de dato.

```composio
type: table
tool: GITHUB_LIST_PROJECT_FIELDS_FOR_USER
path: fields
label: Campos del proyecto 12
limit: 20
empty: Sin campos.
refresh: manual
columns:
  - label: Campo
    path: name
  - label: Tipo
    path: data_type
  - label: Id
    path: id
    format: number
args:
  username: jaminsmoke
  project_number: 12
  per_page: 10
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_PROJECT_FIELDS_FOR_USER
path: fields
label: Campos
item: "{{name}}"
subtitle: "{{data_type}}"
limit: 20
empty: Sin campos.
refresh: manual
args:
  username: jaminsmoke
  project_number: 12
  per_page: 10
```
