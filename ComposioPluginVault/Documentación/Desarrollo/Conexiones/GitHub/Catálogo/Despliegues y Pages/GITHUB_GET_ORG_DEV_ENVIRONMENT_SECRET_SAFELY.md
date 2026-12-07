---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ORG_DEV_ENVIRONMENT_SECRET_SAFELY"
nombre: "Secreto de entorno de desarrollo (organización)"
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
  - "Secreto de entorno de desarrollo (organización)"
---

# Secreto de entorno de desarrollo (organización)

Tool `GITHUB_GET_ORG_DEV_ENVIRONMENT_SECRET_SAFELY` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ORG_DEV_ENVIRONMENT_SECRET_SAFELY`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve 404: son secretos de Codespaces de organización y `SiberIA-Solutions` no tiene ninguno con ese nombre.

Sin ejemplo: la organización no tiene ese secreto de Codespaces.
