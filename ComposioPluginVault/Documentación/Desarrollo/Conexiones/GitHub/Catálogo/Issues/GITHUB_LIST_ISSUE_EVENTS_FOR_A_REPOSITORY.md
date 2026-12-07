---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ISSUE_EVENTS_FOR_A_REPOSITORY"
nombre: "Eventos del repositorio"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - timeline
  - list
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
estado: "completado"
aliases:
  - "Eventos del repositorio"
---
# Eventos del repositorio

Tool `GITHUB_LIST_ISSUE_EVENTS_FOR_A_REPOSITORY` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ISSUE_EVENTS_FOR_A_REPOSITORY`
- **Familia**: Issues
- **Bloques compatibles**: `table`, `timeline`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: `details: [5]` con `per_page: 5` en `ComposioHQ/composio`; cada evento trae su `issue`, que es un objeto completo con `number` y `title`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los eventos de issues de todo el repositorio, con el issue al que pertenecen.

```composio
type: table
tool: GITHUB_LIST_ISSUE_EVENTS_FOR_A_REPOSITORY
path: details
label: Actividad de issues
limit: 10
empty: Sin eventos.
refresh: manual
columns:
  - label: Evento
    path: event
  - label: Issue
    path: issue.number
  - label: Título
    path: issue.title
    format: line
  - label: Autor
    path: actor.login
  - label: Fecha
    path: created_at
    format: relative
args:
  owner: ComposioHQ
  repo: composio
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: timeline
tool: GITHUB_LIST_ISSUE_EVENTS_FOR_A_REPOSITORY
path: details
label: Cronología del repositorio
item: "{{event}}"
subtitle: "#{{issue.number}} · {{actor.login}}"
datePath: created_at
limit: 10
empty: Sin actividad.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  per_page: 5
```
