---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_ACTIVITIES"
nombre: "List repository activities"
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
  - "Actividad del repositorio"
---

# Actividad del repositorio

Tool `GITHUB_LIST_REPOSITORY_ACTIVITIES` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_ACTIVITIES`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Puede estar vacía en repositorios sin actividad reciente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_ACTIVITIES
path: details
label: Actividad reciente
limit: 10
empty: Sin actividad.
refresh: manual
columns:
  - label: Tipo
    path: activity_type
  - label: Actor
    path: actor.login
  - label: Referencia
    path: ref
  - label: Fecha
    path: timestamp
    format: relative
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
