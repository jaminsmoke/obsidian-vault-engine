---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ALL_API_VERSIONS"
nombre: "Get all API versions"
familia: "Repositorios"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Versiones de la API de GitHub"
---

# Versiones de la API de GitHub

Tool `GITHUB_GET_ALL_API_VERSIONS` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ALL_API_VERSIONS`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Limitaciones**: No necesita argumentos; devuelve las versiones en `details`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_GET_ALL_API_VERSIONS
path: details
label: Versiones de API
format: list
limit: 20
```
