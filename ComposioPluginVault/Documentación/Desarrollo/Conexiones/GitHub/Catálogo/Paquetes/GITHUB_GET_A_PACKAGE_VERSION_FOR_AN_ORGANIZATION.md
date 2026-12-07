---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_PACKAGE_VERSION_FOR_AN_ORGANIZATION"
nombre: "Versión de un paquete de una organización"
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
  - "Versión de un paquete de una organización"
---

# Versión de un paquete de una organización

Tool `GITHUB_GET_A_PACKAGE_VERSION_FOR_AN_ORGANIZATION` · lectura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_PACKAGE_VERSION_FOR_AN_ORGANIZATION`
- **Familia**: Paquetes
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la conexión tenga el scope de paquetes
- **Limitaciones**: La conexión de GitHub de Composio solo tiene los scopes `gist`, `project`, `read:org`, `repo` y `workflow`: falta **`read:packages`**, así que la API responde 403 «You need at least read:packages scope to list packages». Para completarla hay que añadir ese scope a la conexión. Sin paquete no hay versión que consultar.

Sin ejemplo: falta el scope read:packages y el paquete no existe.
