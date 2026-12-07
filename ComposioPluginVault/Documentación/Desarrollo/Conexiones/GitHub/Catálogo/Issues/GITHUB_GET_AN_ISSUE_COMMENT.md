---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ISSUE_COMMENT"
nombre: "Un comentario de issue"
familia: "Issues"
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
  - "Un comentario de issue"
---
# Un comentario de issue

Tool `GITHUB_GET_AN_ISSUE_COMMENT` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ISSUE_COMMENT`
- **Familia**: Issues
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Datos verificados**: Comentario `7435516777` del issue 5716, de `Shanmukh-l33t`, creado el 2026-12-05, con 1.716 caracteres de cuerpo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Trae un comentario por su id, con autor, fecha, asociación y reacciones.

```composio
type: fields
tool: GITHUB_GET_AN_ISSUE_COMMENT
label: Comentario 7435516777
refresh: open
ttl: 120
props:
  - path: user.login
    label: Autor
    format: text
  - path: created_at
    label: Fecha
    format: relative
  - path: author_association
    label: Asociación
    format: badge
    map:
      NONE: gray
      MEMBER: green
      OWNER: purple
  - path: html_url
    label: En GitHub
    format: link
args:
  owner: ComposioHQ
  repo: composio
  comment_id: 7435516777
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_GET_AN_ISSUE_COMMENT
path: body
label: Texto del comentario
format: line
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  comment_id: 7435516777
```
