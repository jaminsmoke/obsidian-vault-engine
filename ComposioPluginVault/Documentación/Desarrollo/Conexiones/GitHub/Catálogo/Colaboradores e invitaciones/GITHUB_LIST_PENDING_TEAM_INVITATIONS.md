---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PENDING_TEAM_INVITATIONS"
nombre: "Listar las invitaciones pendientes del equipo"
familia: "Colaboradores e invitaciones"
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
  - "Listar las invitaciones pendientes del equipo"
---

# Listar las invitaciones pendientes del equipo

Tool `GITHUB_LIST_PENDING_TEAM_INVITATIONS` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PENDING_TEAM_INVITATIONS`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin invitaciones pendientes devuelve `{ "invitations": [], "total_count": 0 }`.

Lista las invitaciones pendientes de un equipo.

> [!note] Respuesta verificada
> Con el equipo `core` devuelve `{ "invitations": [], "total_count": 0 }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_PENDING_TEAM_INVITATIONS
label: Listar las invitaciones pendientes del equipo
description: Lista las invitaciones pendientes de un equipo.
submit: Listar invitaciones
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
