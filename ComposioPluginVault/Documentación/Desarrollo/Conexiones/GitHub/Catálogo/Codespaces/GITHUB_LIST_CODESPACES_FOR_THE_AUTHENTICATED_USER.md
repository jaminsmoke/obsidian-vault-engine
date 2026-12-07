---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CODESPACES_FOR_THE_AUTHENTICATED_USER"
nombre: "Codespaces de la cuenta"
familia: "Codespaces"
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
  - "Codespaces de la cuenta"
---

# Codespaces de la cuenta

Tool `GITHUB_LIST_CODESPACES_FOR_THE_AUTHENTICATED_USER` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CODESPACES_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Codespaces
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el total de codespaces
- **Limitaciones**: La cuenta no tiene codespaces: la respuesta real es `{"codespaces": [], "total_count": 0}`, así que el único dato mostrable es el total y no hay elementos para una lista. `per_page` va de 30 por defecto a 100 como máximo, y `repository_id` filtra por repositorio.

Lista los codespaces de la cuenta autenticada, con filtro opcional por repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_CODESPACES_FOR_THE_AUTHENTICATED_USER
label: Codespaces de la cuenta
refresh: manual
props:
  - path: total_count
    label: Total
args:
  per_page: 30
```
