---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REACTIONS_FOR_A_PULL_REQUEST_REVIEW_COMMENT"
nombre: "List reactions for a pull request review comment"
familia: "Pull requests"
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
  - "Reacciones de un comentario de revisión"
---

# Reacciones de un comentario de revisión

Tool `GITHUB_LIST_REACTIONS_FOR_A_PULL_REQUEST_REVIEW_COMMENT` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REACTIONS_FOR_A_PULL_REQUEST_REVIEW_COMMENT`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table` con usuario, reacción y fecha
- **Limitaciones**: Solo lee. La respuesta agrupa las reacciones en `details`; el comentario de ejemplo no tiene ninguna, así que la tabla muestra el estado vacío.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REACTIONS_FOR_A_PULL_REQUEST_REVIEW_COMMENT
path: details
label: Reacciones del comentario 4814060131
limit: 20
empty: Sin reacciones.
refresh: manual
columns:
  - label: Usuario
    path: user.login
  - label: Reacción
    path: content
  - label: Creada
    path: created_at
    format: relative
args:
  owner: microsoft
  repo: vscode
  comment_id: 4814060131
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_REACTIONS_FOR_A_PULL_REQUEST_REVIEW_COMMENT
label: Reacciones de un comentario
submit: Consultar
fields:
- key: comment_id
  label: ID del comentario
  type: number
  default: 4814060131
  required: true
args:
  owner: microsoft
  repo: vscode
```
