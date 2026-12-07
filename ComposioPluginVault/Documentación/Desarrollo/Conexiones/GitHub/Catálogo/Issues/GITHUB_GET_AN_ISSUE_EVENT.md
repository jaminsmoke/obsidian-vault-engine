---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ISSUE_EVENT"
nombre: "Un evento de issue"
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
  - "Un evento de issue"
---
# Un evento de issue

Tool `GITHUB_GET_AN_ISSUE_EVENT` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ISSUE_EVENT`
- **Familia**: Issues
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Datos verificados**: Evento `38265015550`: `labeled` con la etiqueta `bug`, el 2026-12-04, en el issue 5716.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Trae un evento suelto del historial de un issue por su id: etiquetado, asignación, cierre y demás.

```composio
type: fields
tool: GITHUB_GET_AN_ISSUE_EVENT
label: Evento 38265015550
refresh: open
ttl: 120
props:
  - path: event
    label: Evento
    format: badge
    map:
      labeled: blue
      assigned: green
      closed: purple
  - path: label.name
    label: Etiqueta
  - path: actor.login
    label: Autor
  - path: created_at
    label: Fecha
    format: relative
  - path: url
    label: API
    format: link
args:
  owner: ComposioHQ
  repo: composio
  event_id: 38265015550
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_GET_AN_ISSUE_EVENT
path: event
label: Tipo de evento
format: text
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  event_id: 38265015550
```
