---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_USERS_BLOCKED_BY_AN_ORGANIZATION"
nombre: "Cuentas bloqueadas por la organización"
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
  - "Cuentas bloqueadas por la organización"
---

# Cuentas bloqueadas por la organización

Tool `GITHUB_LIST_USERS_BLOCKED_BY_AN_ORGANIZATION` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_USERS_BLOCKED_BY_AN_ORGANIZATION`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Responde `blocked_users: []`. La llamada responde con la lista vacía (0 bloqueos); sin elementos no hay campos reales con los que validar la plantilla.

Sin ejemplo: la organización no tiene cuentas bloqueadas.
