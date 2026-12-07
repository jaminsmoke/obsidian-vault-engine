---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PUBLIC_ORGANIZATION_MEMBERS"
nombre: "Miembros públicos de la organización"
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
  - "Miembros públicos de la organización"
---

# Miembros públicos de la organización

Tool `GITHUB_LIST_PUBLIC_ORGANIZATION_MEMBERS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PUBLIC_ORGANIZATION_MEMBERS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Responde `members: []`. La llamada responde con la lista vacía (0 miembros públicos); sin elementos no hay campos reales con los que validar la plantilla.

Sin ejemplo: no hay miembros públicos.
