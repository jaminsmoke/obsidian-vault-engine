---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PUBLIC_ORGANIZATION_EVENTS"
nombre: "List public organization events"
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
  - "Eventos de una organización"
---

# Eventos de una organización

Tool `GITHUB_LIST_PUBLIC_ORGANIZATION_EVENTS` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PUBLIC_ORGANIZATION_EVENTS`
- **Familia**: Organizaciones
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con tipo, actor y repositorio
- **Limitaciones**: `org` es obligatorio. La lista va en `events` y solo incluye actividad pública.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_PUBLIC_ORGANIZATION_EVENTS
path: events
label: Eventos de la organización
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
  org: github
  per_page: 10
```
