---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_TEAMS"
nombre: "Equipos de la organización (listado)"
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
  - "Equipos de la organización (listado)"
---

# Equipos de la organización (listado)

Tool `GITHUB_LIST_TEAMS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_TEAMS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Responde `teams: []`. La llamada responde con la lista vacía (0 equipos); sin elementos no hay campos reales con los que validar la plantilla.

Sin ejemplo: la organización no tiene equipos.
