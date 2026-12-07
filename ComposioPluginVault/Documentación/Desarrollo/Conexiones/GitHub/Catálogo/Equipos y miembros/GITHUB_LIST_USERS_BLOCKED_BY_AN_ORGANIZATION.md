---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_USERS_BLOCKED_BY_AN_ORGANIZATION"
nombre: "Listar bloqueados de la organización"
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
  - "Listar bloqueados de la organización"
---

# Listar bloqueados de la organización

Tool `GITHUB_LIST_USERS_BLOCKED_BY_AN_ORGANIZATION` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_USERS_BLOCKED_BY_AN_ORGANIZATION`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Requiere administración para modificarla; la lectura basta con `read:org`.

Lista los usuarios bloqueados por una organización.

> [!note] Respuesta verificada
> En `SiberIA-Solutions` devuelve `{ "blocked_users": [] }`: no hay bloqueos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_USERS_BLOCKED_BY_AN_ORGANIZATION
label: Listar bloqueados de la organización
description: Lista los usuarios bloqueados por una organización.
submit: Listar bloqueados
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: per_page
    label: "Resultados por página"
    type: number
    default: 30
```
