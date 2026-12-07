---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_TEAM_MEMBERSHIP_FOR_A_USER"
nombre: "Ver la pertenencia de un usuario a un equipo"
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
  - "Ver la pertenencia de un usuario a un equipo"
---

# Ver la pertenencia de un usuario a un equipo

Tool `GITHUB_GET_TEAM_MEMBERSHIP_FOR_A_USER` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_TEAM_MEMBERSHIP_FOR_A_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: El usuario tiene que estar en la organización y el equipo existir.

Devuelve si el usuario pertenece al equipo y con qué rol.

> [!note] Respuesta verificada
> Con `jaminsmoke` en `core` devuelve `is_member: true` y `membership.role: "maintainer"`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_TEAM_MEMBERSHIP_FOR_A_USER
label: Ver la pertenencia de un usuario a un equipo
description: Devuelve si el usuario pertenece al equipo y con qué rol.
submit: Ver pertenencia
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
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"

```
