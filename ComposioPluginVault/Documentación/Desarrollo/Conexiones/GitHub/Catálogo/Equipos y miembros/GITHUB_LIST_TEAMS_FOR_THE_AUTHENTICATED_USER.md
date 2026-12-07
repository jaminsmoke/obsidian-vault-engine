---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_TEAMS_FOR_THE_AUTHENTICATED_USER"
nombre: "Listar mis equipos"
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
  - "Listar mis equipos"
---

# Listar mis equipos

Tool `GITHUB_LIST_TEAMS_FOR_THE_AUTHENTICATED_USER` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_TEAMS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo equipos de organizaciones a las que pertenece la cuenta.

Lista los equipos de los que forma parte la cuenta autenticada.

> [!note] Respuesta verificada
> Devuelve `{ "details": [] }`: la cuenta no pertenece a ningún equipo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_TEAMS_FOR_THE_AUTHENTICATED_USER
label: Listar mis equipos
description: Lista los equipos de los que forma parte la cuenta autenticada.
submit: Listar equipos
result: notice
fields:
  - key: per_page
    label: "Resultados por página"
    type: number
    default: 30
```
