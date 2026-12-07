---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_STATUS_CHECK_CONTEXTS"
nombre: "Contextos de estado de una rama"
familia: "Checks y estado"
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
  - "Contextos de estado de una rama"
---

# Contextos de estado de una rama

Tool `GITHUB_LIST_STATUS_CHECK_CONTEXTS` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_STATUS_CHECK_CONTEXTS`
- **Familia**: Checks y estado
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Responde `contexts: []`: sin checks de estado clásicos ni commit reciente con estados, la lista viene vacía.

Sin ejemplo: no hay contextos de estado.
