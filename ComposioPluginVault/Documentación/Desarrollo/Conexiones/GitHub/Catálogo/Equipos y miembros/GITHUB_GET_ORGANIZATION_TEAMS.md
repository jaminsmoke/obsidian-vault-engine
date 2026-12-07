---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ORGANIZATION_TEAMS"
nombre: "Listar equipos de la organización"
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
  - "Listar equipos de la organización"
---

# Listar equipos de la organización

Tool `GITHUB_GET_ORGANIZATION_TEAMS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ORGANIZATION_TEAMS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Requiere `read:org`; `team_type` distingue visibles y secretos.

Lista los equipos de una organización.

> [!note] Respuesta verificada
> En `SiberIA-Solutions` devuelve `{ "teams": [] }`: la organización no tiene equipos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_ORGANIZATION_TEAMS
label: Listar equipos de la organización
description: Lista los equipos de una organización.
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
