---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_DEPLOY_KEYS"
nombre: "Claves de despliegue del repositorio"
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
  - "Claves de despliegue del repositorio"
---

# Claves de despliegue del repositorio

Tool `GITHUB_LIST_DEPLOY_KEYS` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_DEPLOY_KEYS`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Responde `deploy_keys: []` y el repositorio no tiene ninguna clave de despliegue, así que no hay campos reales con los que validar la plantilla.

Sin ejemplo: el repositorio no tiene claves de despliegue.
