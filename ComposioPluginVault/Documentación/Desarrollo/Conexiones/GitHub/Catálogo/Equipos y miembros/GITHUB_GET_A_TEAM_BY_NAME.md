---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_TEAM_BY_NAME"
nombre: "Ver un equipo por su slug"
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
  - "Ver un equipo por su slug"
---

# Ver un equipo por su slug

Tool `GITHUB_GET_A_TEAM_BY_NAME` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_TEAM_BY_NAME`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: La organización tiene que tener ese equipo; con un slug inexistente responde 404.

Devuelve los datos del equipo indicado de la organización.

> [!note] Respuesta verificada
> Con `SiberIA-Solutions` y el equipo `core` devuelve `id: 21040817`, `slug: "core"`, `privacy: "closed"` y `members_count: 1`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_A_TEAM_BY_NAME
label: Ver un equipo por su slug
description: Devuelve los datos del equipo indicado de la organización.
submit: Ver equipo
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: team_slug
    label: "Equipo"
    required: true
    default: "core"

```
