---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PACKAGES_FOR_THE_AUTHENTICATED_USER"
nombre: "Paquetes de la cuenta autenticada"
familia: "Paquetes"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - fields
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
  - "Paquetes de la cuenta autenticada"
---

# Paquetes de la cuenta autenticada

Tool `GITHUB_LIST_PACKAGES_FOR_THE_AUTHENTICATED_USER` · lectura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PACKAGES_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Paquetes
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la conexión tenga el scope de paquetes
- **Limitaciones**: La conexión de GitHub de Composio solo tiene los scopes `gist`, `project`, `read:org`, `repo` y `workflow`: falta **`read:packages`**, así que la API responde 403 «You need at least read:packages scope to list packages». Para completarla hay que añadir ese scope a la conexión. Probado con "container" y da el mismo 403 que con "npm".

Sin ejemplo: falta el scope read:packages para listar.
