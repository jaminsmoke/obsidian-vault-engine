---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PACKAGES_FOR_AN_ORGANIZATION"
nombre: "Paquetes de una organización"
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
  - "Paquetes de una organización"
---

# Paquetes de una organización

Tool `GITHUB_LIST_PACKAGES_FOR_AN_ORGANIZATION` · lectura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PACKAGES_FOR_AN_ORGANIZATION`
- **Familia**: Paquetes
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la conexión tenga el scope de paquetes
- **Limitaciones**: La conexión de GitHub de Composio solo tiene los scopes `gist`, `project`, `read:org`, `repo` y `workflow`: falta **`read:packages`**, así que la API responde 403 «You need at least read:packages scope to list packages». Para completarla hay que añadir ese scope a la conexión. Con el scope puesto, además haría falta ser miembro con acceso a los paquetes de la organización.

Sin ejemplo: falta el scope read:packages para listar.
