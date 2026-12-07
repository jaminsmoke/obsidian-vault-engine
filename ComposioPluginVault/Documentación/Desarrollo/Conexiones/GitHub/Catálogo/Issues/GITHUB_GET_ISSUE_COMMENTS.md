---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ISSUE_COMMENTS"
nombre: "Comentarios de un issue"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - table
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
estado: "completado"
aliases:
  - "Comentarios de un issue"
---
# Comentarios de un issue

Tool `GITHUB_GET_ISSUE_COMMENTS` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ISSUE_COMMENTS`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `comments: [2]` en el issue 5716, de `Shanmukh-l33t` y `chaitanya0305`, con `per_page: 5`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los comentarios de un issue con autor, fecha y enlace.

```composio
type: list
tool: GITHUB_GET_ISSUE_COMMENTS
path: comments
label: Comentarios del issue
item: "{{user.login}}"
subtitle: "{{created_at}}"
link: "{{html_url}}"
limit: 10
empty: Sin comentarios.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_GET_ISSUE_COMMENTS
path: comments
label: Comentarios
link: "{{html_url}}"
limit: 10
empty: Sin comentarios.
refresh: manual
columns:
  - label: Autor
    path: user.login
  - label: Fecha
    path: created_at
    format: relative
  - label: Texto
    path: body
    format: line
    link: true
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```
