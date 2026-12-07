---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PACKAGE_VERSIONS_FOR_A_PACKAGE_OWNED_BY_A_USER"
nombre: "Versiones de un paquete de una cuenta"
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
  - "Versiones de un paquete de una cuenta"
---

# Versiones de un paquete de una cuenta

Tool `GITHUB_LIST_PACKAGE_VERSIONS_FOR_A_PACKAGE_OWNED_BY_A_USER` · lectura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PACKAGE_VERSIONS_FOR_A_PACKAGE_OWNED_BY_A_USER`
- **Familia**: Paquetes
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la conexión tenga el scope de paquetes
- **Limitaciones**: La conexión de GitHub de Composio solo tiene los scopes `gist`, `project`, `read:org`, `repo` y `workflow`: falta **`read:packages`**, así que la API responde 403 «You need at least read:packages scope to list packages». Para completarla hay que añadir ese scope a la conexión. Sin paquete no hay versiones.

Sin ejemplo: falta el scope read:packages y el paquete no existe.
