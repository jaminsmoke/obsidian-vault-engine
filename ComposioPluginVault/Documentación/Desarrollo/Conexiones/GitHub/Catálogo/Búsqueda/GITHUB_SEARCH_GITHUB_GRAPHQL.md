---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_GITHUB_GRAPHQL"
nombre: "GitHub GraphQL Search"
familia: "Búsqueda"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - chart
  - timeline
estado: "completado"
aliases:
  - "GitHub GraphQL Search"
---

# GitHub GraphQL Search

Tool `GITHUB_SEARCH_GITHUB_GRAPHQL` · lectura · Búsqueda.

## Ficha

- **Bloques compatibles**: `form`, `value`, `table`
- **Recomendado**: `form` para construir la consulta y ver el JSON completo
- **Limitaciones**: `query` y `type` son obligatorios. `type` admite `ISSUE`, `REPOSITORY`, `USER` y `DISCUSSION`; la respuesta es GraphQL, así que el formulario devuelve JSON.

## Consulta GraphQL

```composio
type: form
tool: GITHUB_SEARCH_GITHUB_GRAPHQL
label: Buscar con GraphQL
submit: Buscar
description: Consulta issues, repositorios, usuarios o discusiones.
fields:
  - key: type
    label: Tipo
    type: select
    options:
      - ISSUE
      - REPOSITORY
      - USER
      - DISCUSSION
    default: ISSUE
    required: true
  - key: query
    label: Consulta
    placeholder: repo:jaminsmoke/obsidian-composio-tools is:issue
    required: true
  - key: first
    label: Resultados
    type: number
    default: 5
```

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Ejecutar
  tool: GITHUB_SEARCH_GITHUB_GRAPHQL
  result: notice
  args:
    query: ''
    type: ''
```
