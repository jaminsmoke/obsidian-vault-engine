---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_TEAMS"
nombre: "Listar equipos"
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
  - "Listar equipos"
---

# Listar equipos

Tool `GITHUB_LIST_TEAMS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_TEAMS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `team_type` filtra visibles y secretos; requiere `read:org`.

Lista los equipos de una organización con paginación.

> [!note] Respuesta verificada
> En `SiberIA-Solutions` devuelve `{ "teams": [] }`: no hay equipos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_TEAMS
label: Listar equipos
description: Lista los equipos de una organización con paginación.
submit: Listar equipos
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
