---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ENVIRONMENT_SECRET"
nombre: "Secreto de un entorno"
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
  - "Secreto de un entorno"
---

# Secreto de un entorno

Tool `GITHUB_GET_AN_ENVIRONMENT_SECRET` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ENVIRONMENT_SECRET`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve 404: el entorno `github-pages` no tiene secretos. Aunque existiera, el valor nunca se devuelve, solo los metadatos.

Sin ejemplo: el entorno no tiene ese secreto.
