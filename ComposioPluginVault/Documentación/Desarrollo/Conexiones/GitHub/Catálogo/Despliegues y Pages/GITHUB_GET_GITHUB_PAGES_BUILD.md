---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GITHUB_PAGES_BUILD"
nombre: "Build de Pages por id"
familia: "Despliegues y Pages"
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
  - "Build de Pages por id"
---

# Build de Pages por id

Tool `GITHUB_GET_GITHUB_PAGES_BUILD` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GITHUB_PAGES_BUILD`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve 404: los builds legacy de Pages no publican `id`, así que no hay id con el que consultar un build concreto.

Sin ejemplo: los builds legacy no tienen id.
