---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_TEAMS_FOR_THE_AUTHENTICATED_USER"
nombre: "Tus equipos"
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
  - "Tus equipos"
---

# Tus equipos

Tool `GITHUB_LIST_TEAMS_FOR_THE_AUTHENTICATED_USER` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_TEAMS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Responde `details: []`. La llamada responde con la lista vacía (0 equipos); sin elementos no hay campos reales con los que validar la plantilla.

Sin ejemplo: la cuenta no pertenece a ningún equipo.
