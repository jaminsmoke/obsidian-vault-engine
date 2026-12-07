---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_TEAM_MEMBERS"
nombre: "Ver los miembros de un equipo"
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
  - "Ver los miembros de un equipo"
---

# Ver los miembros de un equipo

Tool `GITHUB_GET_TEAM_MEMBERS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_TEAM_MEMBERS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Necesita el equipo real; sin equipo la API responde 404.

Devuelve los miembros del equipo.

> [!note] Respuesta verificada
> Con el equipo `core` devuelve `members` con `jaminsmoke`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_TEAM_MEMBERS
label: Ver los miembros de un equipo
description: Devuelve los miembros del equipo.
submit: Ver miembros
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
