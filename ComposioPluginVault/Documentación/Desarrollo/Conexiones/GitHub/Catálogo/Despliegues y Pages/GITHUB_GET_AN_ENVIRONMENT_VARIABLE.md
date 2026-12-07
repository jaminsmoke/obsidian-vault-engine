---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ENVIRONMENT_VARIABLE"
nombre: "Variable de un entorno"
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
  - "Variable de un entorno"
---

# Variable de un entorno

Tool `GITHUB_GET_AN_ENVIRONMENT_VARIABLE` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ENVIRONMENT_VARIABLE`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve 404: el entorno `github-pages` no tiene variables.

Sin ejemplo: el entorno no tiene esa variable.
