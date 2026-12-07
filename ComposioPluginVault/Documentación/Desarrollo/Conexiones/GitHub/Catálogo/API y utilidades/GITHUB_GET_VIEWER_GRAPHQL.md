---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_VIEWER_GRAPHQL"
nombre: "Tu perfil por GraphQL"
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
  - "Tu perfil por GraphQL"
---

# Tu perfil por GraphQL

Tool `GITHUB_GET_VIEWER_GRAPHQL` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_VIEWER_GRAPHQL`
- **Familia**: API y utilidades
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Es la consulta `viewer` de GraphQL: el `id` es el global nuevo, no el id numérico de la API REST.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_VIEWER_GRAPHQL
label: Tu perfil por GraphQL
refresh: manual
props:
  - path: viewer.login
    label: "Cuenta"
  - path: viewer.name
    label: "Nombre"
  - path: viewer.company
    label: "Empresa"
  - path: viewer.createdAt
    label: "Alta"
```
