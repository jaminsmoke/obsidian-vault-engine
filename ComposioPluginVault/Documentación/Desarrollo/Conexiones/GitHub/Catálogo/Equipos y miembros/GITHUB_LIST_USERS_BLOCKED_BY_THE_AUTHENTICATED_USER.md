---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_USERS_BLOCKED_BY_THE_AUTHENTICATED_USER"
nombre: "Listar mis bloqueados"
familia: "Equipos y miembros"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Listar mis bloqueados"
---

# Listar mis bloqueados

Tool `GITHUB_LIST_USERS_BLOCKED_BY_THE_AUTHENTICATED_USER` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_USERS_BLOCKED_BY_THE_AUTHENTICATED_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo bloqueos de la cuenta autenticada, no de sus organizaciones.

Lista los usuarios que la cuenta ha bloqueado.

> [!note] Respuesta verificada
> Devuelve `{ "details": [] }`: la cuenta no ha bloqueado a nadie.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_USERS_BLOCKED_BY_THE_AUTHENTICATED_USER
label: Listar mis bloqueados
description: Lista los usuarios que la cuenta ha bloqueado.
submit: Listar bloqueados
result: notice
fields:
  - key: per_page
    label: "Resultados por página"
    type: number
    default: 30
```
