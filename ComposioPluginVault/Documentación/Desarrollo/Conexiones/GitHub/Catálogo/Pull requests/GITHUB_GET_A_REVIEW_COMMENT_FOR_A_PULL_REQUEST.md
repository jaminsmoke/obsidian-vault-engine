---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST"
nombre: "Get a review comment for a pull request"
familia: "Pull requests"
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
  - "Detalle de un comentario de revisión"
---

# Detalle de un comentario de revisión

Tool `GITHUB_GET_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con archivo, línea, autor, fecha y enlace
- **Limitaciones**: Solo lee. El `comment_id` se obtiene con `GITHUB_LIST_REVIEW_COMMENTS_ON_A_PULL_REQUEST` o con `GITHUB_LIST_COMMENTS_FOR_A_PULL_REQUEST_REVIEW`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST
label: Comentario de revisión 4814060131
refresh: manual
props:
  - path: path
    label: Archivo
  - path: original_line
    label: Línea original
    format: number
  - path: user.login
    label: Autor
  - path: created_at
    label: Creado
    format: date
  - path: body
    label: Comentario
  - path: html_url
    label: Enlace
    format: link
args:
  owner: microsoft
  repo: vscode
  comment_id: 4814060131
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST
label: Detalle de un comentario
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
