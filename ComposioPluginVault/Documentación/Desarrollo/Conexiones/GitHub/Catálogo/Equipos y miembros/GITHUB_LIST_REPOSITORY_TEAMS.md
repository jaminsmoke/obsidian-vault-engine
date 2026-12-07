---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_TEAMS"
nombre: "Equipos con acceso a un repositorio"
familia: "Equipos y miembros"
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
estado: "parcial"
aliases:
  - "Equipos con acceso a un repositorio"
---

# Equipos con acceso a un repositorio

Tool `GITHUB_LIST_REPOSITORY_TEAMS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_TEAMS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Responde `teams: []` para `PersonalBar`. La llamada responde con la lista vacía (0 equipos); sin elementos no hay campos reales con los que validar la plantilla.

Sin ejemplo: el repositorio no tiene equipos.
