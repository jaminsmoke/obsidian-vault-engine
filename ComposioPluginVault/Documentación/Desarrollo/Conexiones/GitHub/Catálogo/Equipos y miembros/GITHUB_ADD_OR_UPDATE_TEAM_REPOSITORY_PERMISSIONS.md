---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_OR_UPDATE_TEAM_REPOSITORY_PERMISSIONS"
nombre: "Dar permisos de repositorio a un equipo"
familia: "Equipos y miembros"
tipo: "escritura"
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
  - "Dar permisos de repositorio a un equipo"
---

# Dar permisos de repositorio a un equipo

Tool `GITHUB_ADD_OR_UPDATE_TEAM_REPOSITORY_PERMISSIONS` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_OR_UPDATE_TEAM_REPOSITORY_PERMISSIONS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `SiberIA-Solutions` no tiene equipos (0), así que el slug `core` no existe y la operación fallaría con 404. El repositorio `PersonalBar` no pertenece a la organización, así que las tools por equipo responderán 404.

Concede al equipo un permiso concreto sobre el repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_OR_UPDATE_TEAM_REPOSITORY_PERMISSIONS
label: Dar permisos de repositorio a un equipo
description: "Concede al equipo un permiso concreto sobre el repositorio."
submit: Ejecutar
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
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: permission
    label: "Permiso"
    type: select
    default: "push"
    options:
      - "pull"
      - "triage"
      - "push"
      - "maintain"
      - "admin"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Con `admin` el equipo puede cambiar ajustes y permisos del repositorio.
