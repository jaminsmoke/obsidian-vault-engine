---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_LIST_PLANNING_STATUSES"
nombre: "Estados de planificación del repositorio"
familia: "Checks y estado"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - value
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
  - "Estados de planificación del repositorio"
---

# Estados de planificación del repositorio

Tool `GITHUB_REPOS_LIST_PLANNING_STATUSES` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_LIST_PLANNING_STATUSES`
- **Familia**: Checks y estado
- **Bloques compatibles**: `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list` con los datos de la respuesta
- **Limitaciones**: Son los estados del nuevo planificador de proyectos, con su categoría (`backlog`, `planned`, `started`…) y un id numérico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_REPOS_LIST_PLANNING_STATUSES
path: details
label: Estados de planificación del repositorio
item: "{{name}}"
subtitle: "{{category}}"
limit: 10
empty: Sin estados de planificación.
args:
  owner: jaminsmoke
  repo: PersonalBar
```
