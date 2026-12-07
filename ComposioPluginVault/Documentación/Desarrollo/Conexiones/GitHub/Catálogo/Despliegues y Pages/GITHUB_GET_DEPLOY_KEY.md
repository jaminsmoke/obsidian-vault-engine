---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DEPLOY_KEY"
nombre: "Clave de despliegue"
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
  - "Clave de despliegue"
---

# Clave de despliegue

Tool `GITHUB_GET_DEPLOY_KEY` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_DEPLOY_KEY`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve 404: el repositorio no tiene claves de despliegue, así que ningún id existe.

Sin ejemplo: el repositorio no tiene claves de despliegue.
