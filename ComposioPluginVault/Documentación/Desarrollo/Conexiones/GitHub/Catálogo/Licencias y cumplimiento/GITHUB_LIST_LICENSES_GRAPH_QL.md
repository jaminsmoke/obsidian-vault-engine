---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_LICENSES_GRAPH_QL"
nombre: "List Licenses (GraphQL)"
familia: "Licencias y cumplimiento"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - value
  - list
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Licencias por GraphQL"
---

# Licencias por GraphQL

Tool `GITHUB_LIST_LICENSES_GRAPH_QL` · lectura · Licencias y cumplimiento.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_LICENSES_GRAPH_QL`
- **Familia**: Licencias y cumplimiento
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` sobre `licenses`
- **Limitaciones**: Devuelve las mismas 13 licencias que la versión REST, pero la respuesta pesa unos 180 KB porque incluye el texto legal de todas. Usa [[GITHUB_GET_LICENSE_GRAPH_QL]] si solo necesitas una. Los campos van en camelCase (`spdxId`).

> [!note] Respuesta verificada
> Devuelve las mismas 13 licencias que la versión REST, pero la respuesta pesa unos 180 KB porque incluye el texto legal de todas.

```composio
type: table
tool: GITHUB_LIST_LICENSES_GRAPH_QL
path: licenses
label: Licencias disponibles (GraphQL)
limit: 15
empty: Sin licencias.
refresh: manual
columns:
  - label: Clave
    path: key
  - label: Nombre
    path: name
  - label: SPDX
    path: spdxId
  - label: Enlace
    path: url
    format: link
```
