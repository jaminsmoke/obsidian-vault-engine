---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GRAPHQL_RATE_LIMIT"
nombre: "Límite de GraphQL"
familia: "API y utilidades"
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
  - "Límite de GraphQL"
---

# Límite de GraphQL

Tool `GITHUB_GET_GRAPHQL_RATE_LIMIT` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GRAPHQL_RATE_LIMIT`
- **Familia**: API y utilidades
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: El límite de GraphQL es de 10 000 puntos por hora y cada consulta cuesta según sus nodos; `resetAt` viene en ISO 8601.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_GRAPHQL_RATE_LIMIT
label: Límite de GraphQL
refresh: manual
props:
  - path: rate_limit.limit
    label: "Límite"
  - path: rate_limit.remaining
    label: "Restantes"
  - path: rate_limit.used
    label: "Usados"
  - path: rate_limit.cost
    label: "Coste"
  - path: rate_limit.resetAt
    label: "Se restablece"
```
