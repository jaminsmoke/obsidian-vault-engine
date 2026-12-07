---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_RATE_LIMIT_STATUS_FOR_THE_AUTHENTICATED_USER"
nombre: "Límite de peticiones de la cuenta"
familia: "Checks y estado"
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
  - "Límite de peticiones de la cuenta"
---

# Límite de peticiones de la cuenta

Tool `GITHUB_GET_RATE_LIMIT_STATUS_FOR_THE_AUTHENTICATED_USER` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_RATE_LIMIT_STATUS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Con token de usuario el límite principal es 15 000 por hora; `rate.reset` va en segundos epoch.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_RATE_LIMIT_STATUS_FOR_THE_AUTHENTICATED_USER
label: Límite de peticiones de la cuenta
refresh: manual
props:
  - path: rate.limit
    label: "Límite"
  - path: rate.remaining
    label: "Restantes"
  - path: rate.used
    label: "Usadas"
args:
```
