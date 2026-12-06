---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_COMMENTS_FOR_A_PULL_REQUEST_REVIEW"
nombre: "List comments for a pull request review"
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
  - "Comentarios de una review"
---

# Comentarios de una review

Tool `GITHUB_LIST_COMMENTS_FOR_A_PULL_REQUEST_REVIEW` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_COMMENTS_FOR_A_PULL_REQUEST_REVIEW`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table` con archivo, línea, autor y comentario
- **Limitaciones**: Solo lee. Necesita el `review_id`; la respuesta agrupa los comentarios en `comments`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_COMMENTS_FOR_A_PULL_REQUEST_REVIEW
path: comments
label: Comentarios de la review 6207001692
link: "{{html_url}}"
limit: 20
empty: Sin comentarios.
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
  review_id: 6207001692
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_COMMENTS_FOR_A_PULL_REQUEST_REVIEW
label: Comentarios de una review
submit: Consultar
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 352206
  required: true
- key: review_id
  label: ID de la review
  type: number
  default: 6207001692
  required: true
- key: per_page
  label: Resultados
  type: number
  default: 20
args:
  owner: microsoft
  repo: vscode
```
