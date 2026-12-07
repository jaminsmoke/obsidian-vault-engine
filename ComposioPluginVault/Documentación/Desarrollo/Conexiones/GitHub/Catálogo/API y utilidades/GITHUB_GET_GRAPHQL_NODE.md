---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GRAPHQL_NODE"
nombre: "Nodo de GraphQL por id"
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
  - "Nodo de GraphQL por id"
---

# Nodo de GraphQL por id

Tool `GITHUB_GET_GRAPHQL_NODE` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GRAPHQL_NODE`
- **Familia**: API y utilidades
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Los ids globales antiguos están obsoletos: la respuesta trae una advertencia con el `next_global_id` (para la cuenta, `U_kgDOBM87YQ`) que hay que usar en caché.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_GRAPHQL_NODE
label: Nodo de GraphQL por id
refresh: manual
props:
  - path: data.node.id
    label: "Id del nodo"
args:
  id: "MDQ6VXNlcjgwNjkwMDE3"
```
