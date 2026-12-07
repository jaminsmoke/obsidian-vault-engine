---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REACTIONS_FOR_AN_ISSUE"
nombre: "Reacciones de un issue"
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
  - "Reacciones de un issue"
---
# Reacciones de un issue

Tool `GITHUB_LIST_REACTIONS_FOR_AN_ISSUE` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REACTIONS_FOR_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `timeline`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `reactions: [1]` en el issue 5716: un `+1` de `hadzaratamicba84-design` el 2026-12-05.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista las reacciones del issue, con su tipo y quién las puso. Filtra con `content`.

```composio
type: list
tool: GITHUB_LIST_REACTIONS_FOR_AN_ISSUE
path: reactions
label: Reacciones
item: "{{content}}"
subtitle: "{{user.login}}"
limit: 20
empty: Sin reacciones.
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
type: timeline
tool: GITHUB_LIST_REACTIONS_FOR_AN_ISSUE
path: reactions
label: Cuándo reaccionaron
item: "{{content}}"
subtitle: "{{user.login}}"
datePath: created_at
limit: 20
empty: Sin reacciones.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```
