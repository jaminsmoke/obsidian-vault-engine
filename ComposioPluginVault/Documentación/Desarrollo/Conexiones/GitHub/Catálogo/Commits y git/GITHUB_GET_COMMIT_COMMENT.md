---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_COMMIT_COMMENT"
nombre: "Get a commit comment"
familia: "Commits y git"
tipo: "lectura"
bloque_recomendado:
  - form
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
  - "Get a commit comment"
---

# Get a commit comment

Tool `GITHUB_GET_COMMIT_COMMENT` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `fields`, `value`
- **Recomendado**: `form` con el id del comentario
- **Limitaciones**: necesita un `comment_id` existente; puedes obtenerlo con `GITHUB_LIST_COMMIT_COMMENTS_FOR_A_REPOSITORY`.

## Consulta

```composio
type: form
tool: GITHUB_GET_COMMIT_COMMENT
label: Comentario de commit
submit: Consultar
description: Consulta un comentario por su id numérico.
fields:
  - key: owner
    label: Propietario
    default: jaminsmoke
    required: true
  - key: repo
    label: Repositorio
    default: obsidian-composio-tools
    required: true
  - key: comment_id
    label: ID del comentario
    type: number
    default: 1
    required: true
```

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Ejecutar
  tool: GITHUB_GET_COMMIT_COMMENT
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
    comment_id: 1
```
