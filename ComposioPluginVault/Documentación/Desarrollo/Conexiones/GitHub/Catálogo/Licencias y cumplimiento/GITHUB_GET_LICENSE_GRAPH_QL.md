---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_LICENSE_GRAPH_QL"
nombre: "Get License (GraphQL)"
familia: "Licencias y cumplimiento"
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
estado: "completado"
aliases:
  - "Detalle de licencia por GraphQL"
---

# Detalle de licencia por GraphQL

Tool `GITHUB_GET_LICENSE_GRAPH_QL` · lectura · Licencias y cumplimiento.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_LICENSE_GRAPH_QL`
- **Familia**: Licencias y cumplimiento
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` sobre `license.*`
- **Limitaciones**: La respuesta llega envuelta en `license`, a diferencia de la versión REST, que es plana. `key` es el SPDX en minúsculas (`mit`, `apache-2.0`). Incluye `nickname`, `permissions`, `conditions` y `limitations`, y el texto legal en `body`.

```composio
type: fields
tool: GITHUB_GET_LICENSE_GRAPH_QL
label: Licencia MIT (GraphQL)
refresh: manual
props:
  - path: license.name
    label: Nombre
  - path: license.spdxId
    label: SPDX
  - path: license.key
    label: Clave
  - path: license.nickname
    label: Apodo
  - path: license.description
    label: Descripción
  - path: license.url
    label: Enlace
    format: link
args:
  key: mit
```
