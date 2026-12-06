---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PUBLIC_EVENTS"
nombre: "List public events"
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
  - "Eventos públicos"
---

# Eventos públicos

Tool `GITHUB_LIST_PUBLIC_EVENTS` · lectura · Actividad y feeds.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PUBLIC_EVENTS`
- **Familia**: Actividad y feeds
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con tipo, actor y repositorio
- **Limitaciones**: Los eventos pueden tardar hasta 5 minutos en aparecer. La lista va en `details`, no en `events`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Últimos eventos

```composio
type: table
tool: GITHUB_LIST_PUBLIC_EVENTS
path: details
label: Eventos públicos
limit: 10
empty: Sin eventos públicos.
refresh: manual
columns:
  - label: Tipo
    path: type
  - label: Actor
    path: actor.login
  - label: Repo
    path: repo.name
  - label: Fecha
    path: created_at
    format: relative
args:
  per_page: 10
```
