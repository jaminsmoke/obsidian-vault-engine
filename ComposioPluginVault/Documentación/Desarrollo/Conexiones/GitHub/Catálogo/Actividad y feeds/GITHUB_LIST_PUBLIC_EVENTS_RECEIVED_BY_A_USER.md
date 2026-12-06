---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PUBLIC_EVENTS_RECEIVED_BY_A_USER"
nombre: "List public events received by a user"
familia: "Actividad y feeds"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Eventos recibidos por un usuario"
---

# Eventos recibidos por un usuario

Tool `GITHUB_LIST_PUBLIC_EVENTS_RECEIVED_BY_A_USER` · lectura · Actividad y feeds.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PUBLIC_EVENTS_RECEIVED_BY_A_USER`
- **Familia**: Actividad y feeds
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con tipo, repositorio y fecha
- **Limitaciones**: `username` es obligatorio y su perfil debe ser público. La lista va en `events`; puede venir vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Eventos recibidos

```composio
type: table
tool: GITHUB_LIST_PUBLIC_EVENTS_RECEIVED_BY_A_USER
path: events
label: Eventos recibidos
limit: 10
empty: Sin eventos recibidos.
refresh: manual
columns:
  - label: Tipo
    path: type
  - label: Repo
    path: repo.name
  - label: Fecha
    path: created_at
    format: relative
args:
  username: jaminsmoke
  per_page: 10
```
