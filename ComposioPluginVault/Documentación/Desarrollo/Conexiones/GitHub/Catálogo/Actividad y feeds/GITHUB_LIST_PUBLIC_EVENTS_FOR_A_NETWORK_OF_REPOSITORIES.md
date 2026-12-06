---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PUBLIC_EVENTS_FOR_A_NETWORK_OF_REPOSITORIES"
nombre: "List public events for a network of repositories"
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
  - "Eventos de una red de repositorios"
---

# Eventos de una red de repositorios

Tool `GITHUB_LIST_PUBLIC_EVENTS_FOR_A_NETWORK_OF_REPOSITORIES` · lectura · Actividad y feeds.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PUBLIC_EVENTS_FOR_A_NETWORK_OF_REPOSITORIES`
- **Familia**: Actividad y feeds
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con tipo, actor y repositorio
- **Limitaciones**: `owner` y `repo` son obligatorios. Incluye el repositorio y sus forks, hasta 90 días atrás. La lista va en `details`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Eventos de la red

```composio
type: table
tool: GITHUB_LIST_PUBLIC_EVENTS_FOR_A_NETWORK_OF_REPOSITORIES
path: details
label: Eventos de la red
limit: 10
empty: Sin eventos en la red.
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
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
