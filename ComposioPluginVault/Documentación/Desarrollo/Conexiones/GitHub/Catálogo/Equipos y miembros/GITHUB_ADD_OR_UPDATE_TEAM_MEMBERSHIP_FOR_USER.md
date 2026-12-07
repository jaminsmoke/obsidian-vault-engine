---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_OR_UPDATE_TEAM_MEMBERSHIP_FOR_USER"
nombre: "Añadir o cambiar la pertenencia a un equipo"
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
  - "Añadir o cambiar la pertenencia a un equipo"
---

# Añadir o cambiar la pertenencia a un equipo

Tool `GITHUB_ADD_OR_UPDATE_TEAM_MEMBERSHIP_FOR_USER` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_OR_UPDATE_TEAM_MEMBERSHIP_FOR_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `SiberIA-Solutions` no tiene equipos (0), así que el slug `core` no existe y la operación fallaría con 404.

Añade una cuenta al equipo o cambia su rol dentro de él.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_OR_UPDATE_TEAM_MEMBERSHIP_FOR_USER
label: Añadir o cambiar la pertenencia a un equipo
description: "Añade una cuenta al equipo o cambia su rol dentro de él."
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
  - key: username
    label: "Cuenta"
    required: true
    default: "jaminsmoke"
  - key: role
    label: "Rol en el equipo"
    type: select
    default: "member"
    options:
      - "member"
      - "maintainer"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
