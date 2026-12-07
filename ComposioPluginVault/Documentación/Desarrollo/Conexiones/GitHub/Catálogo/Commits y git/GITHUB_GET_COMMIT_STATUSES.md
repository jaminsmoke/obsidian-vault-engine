---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_COMMIT_STATUSES"
nombre: "Get commit statuses"
familia: "Commits y git"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Get commit statuses"
---

# Get commit statuses

Tool `GITHUB_GET_COMMIT_STATUSES` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `table`, `list`, `value`, `form`
- **Recomendado**: `table` con estado, contexto y fecha
- **Limitaciones**: devuelve estados de commit clásicos, no check runs. El repositorio de ejemplo no tiene estados propios; la tabla puede salir vacía.

## Estados de main

```composio
type: table
tool: GITHUB_GET_COMMIT_STATUSES
path: statuses
label: Estados del commit
limit: 20
empty: Sin estados.
refresh: manual
columns:
  - label: Estado
    path: state
  - label: Contexto
    path: context
  - label: Fecha
    path: created_at
    format: date
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  ref: main
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_COMMIT_STATUSES
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: ref
  label: Referencia
  default: main
  required: true
  type: select
  options:
  - main
  - 0.4.7
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 20
```
