---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_COMMIT"
nombre: "Get a commit"
familia: "Commits y git"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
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
  - "Get a commit"
---

# Get a commit

Tool `GITHUB_GET_A_COMMIT` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `form`
- **Recomendado**: `fields` con mensaje, autor y cambios
- **Limitaciones**: `ref` admite SHA, rama o tag; el diff puede paginarse en commits grandes.

## Detalle del commit

```composio
type: fields
tool: GITHUB_GET_A_COMMIT
label: Commit de Ramas
refresh: manual
props:
  - path: commit.message
    label: Mensaje
    format: line
  - path: commit.author.name
    label: Autor
  - path: stats.total
    label: Cambios
    format: number
  - path: html_url
    label: Ver en GitHub
    format: link
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  ref: main
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_COMMIT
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
```
