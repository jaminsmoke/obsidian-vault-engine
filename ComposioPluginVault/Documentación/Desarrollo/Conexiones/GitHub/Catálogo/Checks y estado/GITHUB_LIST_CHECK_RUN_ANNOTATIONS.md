---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CHECK_RUN_ANNOTATIONS"
nombre: "Anotaciones de una comprobación"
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
  - "Anotaciones de una comprobación"
---

# Anotaciones de una comprobación

Tool `GITHUB_LIST_CHECK_RUN_ANNOTATIONS` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CHECK_RUN_ANNOTATIONS`
- **Familia**: Checks y estado
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Responde `details: []`: la comprobación `Analyze (java-kotlin)` terminó sin anotaciones, así que no hay campos que validar.

Sin ejemplo: la comprobación no tiene anotaciones.
