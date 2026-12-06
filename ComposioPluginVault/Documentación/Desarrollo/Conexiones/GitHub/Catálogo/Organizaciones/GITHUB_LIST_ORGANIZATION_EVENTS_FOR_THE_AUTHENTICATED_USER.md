---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORGANIZATION_EVENTS_FOR_THE_AUTHENTICATED_USER"
nombre: "List organization events for the authenticated user"
familia: "Organizaciones"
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
  - "Eventos de la organización para mí"
---

# Eventos de la organización para mí

Tool `GITHUB_LIST_ORGANIZATION_EVENTS_FOR_THE_AUTHENTICATED_USER` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORGANIZATION_EVENTS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Organizaciones
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con tipo, actor y repositorio
- **Limitaciones**: `org` y `username` son obligatorios. La lista va en `events` y corresponde al dashboard público de esa organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_ORGANIZATION_EVENTS_FOR_THE_AUTHENTICATED_USER
path: events
label: Eventos de la organización
limit: 10
empty: Sin eventos.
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
  org: github
  username: jaminsmoke
  per_page: 10
```
