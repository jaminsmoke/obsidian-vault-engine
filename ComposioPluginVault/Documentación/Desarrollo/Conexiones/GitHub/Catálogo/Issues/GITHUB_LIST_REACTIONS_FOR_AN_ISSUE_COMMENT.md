---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REACTIONS_FOR_AN_ISSUE_COMMENT"
nombre: "Reacciones de un comentario"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - timeline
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
  - "Reacciones de un comentario"
---
# Reacciones de un comentario

Tool `GITHUB_LIST_REACTIONS_FOR_AN_ISSUE_COMMENT` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REACTIONS_FOR_AN_ISSUE_COMMENT`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `timeline`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `reactions: [1]` en el comentario `7435516777`: un `+1` de `hadzaratamicba84-design`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista las reacciones de un comentario de issue, no del issue.

```composio
type: list
tool: GITHUB_LIST_REACTIONS_FOR_AN_ISSUE_COMMENT
path: reactions
label: Reacciones del comentario
item: "{{content}}"
subtitle: "{{user.login}}"
limit: 20
empty: Sin reacciones.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  comment_id: 7435516777
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_LIST_REACTIONS_FOR_AN_ISSUE_COMMENT
path: reactions
label: Reacciones
limit: 20
empty: Sin reacciones.
refresh: manual
columns:
  - label: Reacción
    path: content
  - label: Cuenta
    path: user.login
  - label: Fecha
    path: created_at
    format: relative
args:
  owner: ComposioHQ
  repo: composio
  comment_id: 7435516777
  per_page: 5
```
