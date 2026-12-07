---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ORGANIZATION_TEAMS"
nombre: "Equipos de la organización"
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
  - "Equipos de la organización"
---

# Equipos de la organización

Tool `GITHUB_GET_ORGANIZATION_TEAMS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ORGANIZATION_TEAMS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Responde `teams: []`. La llamada responde con la lista vacía (0 equipos); sin elementos no hay campos reales con los que validar la plantilla.

Sin ejemplo: la organización no tiene equipos.
