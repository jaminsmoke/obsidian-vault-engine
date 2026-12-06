---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CODE_OF_CONDUCT_GRAPH_QL"
nombre: "Get Code of Conduct (GraphQL)"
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
  - "Detalle de código de conducta por GraphQL"
---

# Detalle de código de conducta por GraphQL

Tool `GITHUB_GET_CODE_OF_CONDUCT_GRAPH_QL` · lectura · Licencias y cumplimiento.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CODE_OF_CONDUCT_GRAPH_QL`
- **Familia**: Licencias y cumplimiento
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` sobre `codeOfConduct.*`
- **Limitaciones**: La respuesta llega envuelta en `codeOfConduct`. `url` es `null`, así que no hay enlace utilizable. El texto completo está en `body` (5.224 caracteres para Contributor Covenant).

```composio
type: fields
tool: GITHUB_GET_CODE_OF_CONDUCT_GRAPH_QL
label: Código de conducta (GraphQL)
refresh: manual
props:
  - path: codeOfConduct.name
    label: Nombre
  - path: codeOfConduct.key
    label: Clave
args:
  key: contributor_covenant
```

## Ejemplo compatible

Texto completo del código de conducta.

```composio
type: value
tool: GITHUB_GET_CODE_OF_CONDUCT_GRAPH_QL
path: codeOfConduct.body
label: Texto del código de conducta
format: text
args:
  key: contributor_covenant
```
