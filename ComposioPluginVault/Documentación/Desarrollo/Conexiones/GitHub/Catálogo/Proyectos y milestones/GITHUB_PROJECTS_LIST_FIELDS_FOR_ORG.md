---
tags:
  - composio
  - github-tool
slug: "GITHUB_PROJECTS_LIST_FIELDS_FOR_ORG"
nombre: "Campos de un proyecto de organización"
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
  - "Campos de un proyecto de organización"
---
# Campos de un proyecto de organización

Tool `GITHUB_PROJECTS_LIST_FIELDS_FOR_ORG` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PROJECTS_LIST_FIELDS_FOR_ORG`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: `details: [10]` en el proyecto 1: `Title` (id 404306981), `Assignees`, `Status`, `Labels`, `Linked pull requests` y cinco más.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los campos de un proyecto v2 de organización con su tipo de dato e id.

```composio
type: table
tool: GITHUB_PROJECTS_LIST_FIELDS_FOR_ORG
path: details
label: Campos de dehesaPlatform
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
  org: SiberIA-Solutions
  project_number: 1
  per_page: 10
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_PROJECTS_LIST_FIELDS_FOR_ORG
path: details
label: Campos
item: "{{name}}"
subtitle: "{{data_type}}"
limit: 20
empty: Sin campos.
refresh: manual
args:
  org: SiberIA-Solutions
  project_number: 1
  per_page: 10
```
