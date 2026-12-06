---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CODES_OF_CONDUCT_GRAPHQL"
nombre: "List Codes of Conduct (GraphQL)"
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
  - "Códigos de conducta por GraphQL"
---

# Códigos de conducta por GraphQL

Tool `GITHUB_LIST_CODES_OF_CONDUCT_GRAPHQL` · lectura · Licencias y cumplimiento.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CODES_OF_CONDUCT_GRAPHQL`
- **Familia**: Licencias y cumplimiento
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` sobre `codesOfConduct`
- **Limitaciones**: La lista llega bajo `codesOfConduct` (camelCase) y no bajo `details` como en la versión REST. Devuelve los mismos dos códigos. `url` es `null` en GraphQL, así que no se puede usar como enlace. La respuesta incluye el texto completo de cada código.

```composio
type: table
tool: GITHUB_LIST_CODES_OF_CONDUCT_GRAPHQL
path: codesOfConduct
label: Códigos de conducta (GraphQL)
empty: Sin códigos de conducta.
refresh: manual
columns:
  - label: Clave
    path: key
  - label: Nombre
    path: name
```
