---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_EVENTS"
nombre: "List repository events"
familia: "Repositorios"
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
  - "Eventos del repositorio"
---

# Eventos del repositorio

Tool `GITHUB_LIST_REPOSITORY_EVENTS` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_EVENTS`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Solo incluye eventos públicos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_EVENTS
path: events
label: Eventos del repositorio
limit: 10
empty: Sin eventos.
refresh: manual
columns:
  - label: Tipo
    path: type
  - label: Actor
    path: actor.login
  - label: Fecha
    path: created_at
    format: relative
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
