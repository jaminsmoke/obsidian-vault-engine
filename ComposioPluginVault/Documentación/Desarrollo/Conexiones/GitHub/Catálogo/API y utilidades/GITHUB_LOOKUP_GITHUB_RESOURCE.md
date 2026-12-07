---
tags:
  - composio
  - github-tool
slug: "GITHUB_LOOKUP_GITHUB_RESOURCE"
nombre: "Buscar un recurso por URL"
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
  - "Buscar un recurso por URL"
---

# Buscar un recurso por URL

Tool `GITHUB_LOOKUP_GITHUB_RESOURCE` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LOOKUP_GITHUB_RESOURCE`
- **Familia**: API y utilidades
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Hay que pasar la URL web (`https://github.com/jaminsmoke/PersonalBar`); con la URL de la API (`https://api.github.com/...`) responde «Resource not found at URL».

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LOOKUP_GITHUB_RESOURCE
label: Buscar un recurso por URL
refresh: manual
props:
  - path: __typename
    label: "Tipo"
  - path: url
    label: "URL"
args:
  url: "https://github.com/jaminsmoke/PersonalBar"
```
