---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_TEAM_MEMBERS"
nombre: "Listar los miembros de un equipo"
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
  - "Listar los miembros de un equipo"
---

# Listar los miembros de un equipo

Tool `GITHUB_LIST_TEAM_MEMBERS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_TEAM_MEMBERS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Es la variante con paginación de su pareja; mismo 404 si el equipo no existe.

Lista los miembros del equipo, con paginación.

> [!note] Respuesta verificada
> Con el equipo `core` devuelve `members` con `jaminsmoke`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_TEAM_MEMBERS
label: Listar los miembros de un equipo
description: Lista los miembros del equipo, con paginación.
submit: Listar miembros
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
