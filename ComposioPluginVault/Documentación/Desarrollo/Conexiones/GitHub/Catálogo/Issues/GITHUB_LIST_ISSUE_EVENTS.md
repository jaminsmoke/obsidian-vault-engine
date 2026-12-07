---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ISSUE_EVENTS"
nombre: "Eventos de un issue"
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
  - "Eventos de un issue"
---
# Eventos de un issue

Tool `GITHUB_LIST_ISSUE_EVENTS` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ISSUE_EVENTS`
- **Familia**: Issues
- **Bloques compatibles**: `timeline`, `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `timeline`
- **Datos verificados**: `details: [1]` en el issue 5716: un evento `labeled` con la etiqueta `bug`, el 2026-12-04, de `github-actions[bot]`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista el historial de eventos de un issue. No incluye comentarios; para eso están las tools de comentarios.

```composio
type: timeline
tool: GITHUB_LIST_ISSUE_EVENTS
path: details
label: Historial del issue
item: "{{event}}"
subtitle: "{{actor.login}}"
datePath: created_at
limit: 10
empty: Sin eventos.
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
tool: GITHUB_LIST_ISSUE_EVENTS
path: details
label: Eventos
limit: 10
empty: Sin eventos.
refresh: manual
columns:
  - label: Evento
    path: event
  - label: Etiqueta
    path: label.name
  - label: Autor
    path: actor.login
  - label: Fecha
    path: created_at
    format: relative
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```
