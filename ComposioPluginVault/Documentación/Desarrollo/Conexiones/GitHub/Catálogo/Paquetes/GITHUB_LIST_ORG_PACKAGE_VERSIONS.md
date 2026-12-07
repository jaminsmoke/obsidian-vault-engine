---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORG_PACKAGE_VERSIONS"
nombre: "Versiones de un paquete de la organización"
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
  - "Versiones de un paquete de la organización"
---

# Versiones de un paquete de la organización

Tool `GITHUB_LIST_ORG_PACKAGE_VERSIONS` · lectura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORG_PACKAGE_VERSIONS`
- **Familia**: Paquetes
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la conexión tenga el scope de paquetes
- **Limitaciones**: La conexión de GitHub de Composio solo tiene los scopes `gist`, `project`, `read:org`, `repo` y `workflow`: falta **`read:packages`**, así que la API responde 403 «You need at least read:packages scope to list packages». Para completarla hay que añadir ese scope a la conexión. Sin paquetes en la organización no hay versiones que listar.

Sin ejemplo: falta el scope read:packages y la organización no tiene paquetes.
