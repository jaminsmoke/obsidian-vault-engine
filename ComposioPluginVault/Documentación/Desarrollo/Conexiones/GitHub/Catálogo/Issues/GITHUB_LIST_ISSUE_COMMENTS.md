---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ISSUE_COMMENTS"
nombre: "Comentarios de issue (variante)"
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
  - "Comentarios de issue (variante)"
---
# Comentarios de issue (variante)

Tool `GITHUB_LIST_ISSUE_COMMENTS` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ISSUE_COMMENTS`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `comments: [2]` en el issue 5716; misma respuesta que `GITHUB_GET_ISSUE_COMMENTS`, con filtro opcional `since`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los comentarios de un issue. Acepta `since` para traer solo los posteriores a una fecha.

```composio
type: list
tool: GITHUB_LIST_ISSUE_COMMENTS
path: comments
label: Comentarios
item: "{{user.login}}"
subtitle: "{{body}}"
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
type: list
tool: GITHUB_LIST_ISSUE_COMMENTS
path: comments
label: Comentarios recientes
item: "{{user.login}}"
subtitle: "{{created_at}}"
link: "{{html_url}}"
limit: 5
empty: Sin comentarios desde el 5 de diciembre.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  since: "2026-12-05T00:00:00Z"
  per_page: 5
```
