---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REVIEW_COMMENTS_ON_A_PULL_REQUEST"
nombre: "List review comments on a pull request"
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
  - "Comentarios de revisión de un PR"
---

# Comentarios de revisión de un PR

Tool `GITHUB_LIST_REVIEW_COMMENTS_ON_A_PULL_REQUEST` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REVIEW_COMMENTS_ON_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table` con archivo, línea, autor y comentario
- **Limitaciones**: Solo lee. La respuesta agrupa los comentarios en `comments`. `original_line` puede ser más fiable que `line` cuando el diff ha cambiado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REVIEW_COMMENTS_ON_A_PULL_REQUEST
path: comments
label: Comentarios de revisión del PR #352206
link: "{{html_url}}"
limit: 20
empty: Sin comentarios de revisión.
refresh: manual
columns:
  - label: Archivo
    path: path
    link: true
  - label: Línea
    path: original_line
    format: number
  - label: Autor
    path: user.login
  - label: Comentario
    path: body
    format: line
args:
  owner: microsoft
  repo: vscode
  pull_number: 352206
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_REVIEW_COMMENTS_ON_A_PULL_REQUEST
label: Comentarios de revisión
submit: Consultar
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 352206
  required: true
- key: per_page
  label: Resultados
  type: number
  default: 20
args:
  owner: microsoft
  repo: vscode
```
