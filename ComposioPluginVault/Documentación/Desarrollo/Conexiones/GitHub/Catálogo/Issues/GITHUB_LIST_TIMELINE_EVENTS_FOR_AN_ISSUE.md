---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_TIMELINE_EVENTS_FOR_AN_ISSUE"
nombre: "Cronología del issue"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - timeline
bloque_compatible:
  - timeline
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
  - "Cronología del issue"
---
# Cronología del issue

Tool `GITHUB_LIST_TIMELINE_EVENTS_FOR_AN_ISSUE` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_TIMELINE_EVENTS_FOR_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `timeline`, `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `timeline`
- **Datos verificados**: `events: [3]` en el issue 5716: `labeled` (2026-12-04) y dos `commented` (2026-12-05), cada uno con el id del comentario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista la cronología completa del issue, incluidos los comentarios, con fechas y autores. Es la vista más fiel al historial.

```composio
type: timeline
tool: GITHUB_LIST_TIMELINE_EVENTS_FOR_AN_ISSUE
path: events
label: Cronología del issue
item: "{{event}}"
subtitle: "{{actor.login}}"
datePath: created_at
link: "{{url}}"
limit: 20
empty: Sin actividad.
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
tool: GITHUB_LIST_TIMELINE_EVENTS_FOR_AN_ISSUE
path: events
label: Actividad del issue
item: "{{event}}"
subtitle: "{{actor.login}}"
link: "{{url}}"
limit: 20
empty: Sin actividad.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```
