---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_USERS_BLOCKED_BY_THE_AUTHENTICATED_USER"
nombre: "Cuentas que has bloqueado"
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
  - "Cuentas que has bloqueado"
---

# Cuentas que has bloqueado

Tool `GITHUB_LIST_USERS_BLOCKED_BY_THE_AUTHENTICATED_USER` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_USERS_BLOCKED_BY_THE_AUTHENTICATED_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Responde `details: []`. La llamada responde con la lista vacía (0 bloqueos); sin elementos no hay campos reales con los que validar la plantilla.

Sin ejemplo: la cuenta no ha bloqueado a nadie.
