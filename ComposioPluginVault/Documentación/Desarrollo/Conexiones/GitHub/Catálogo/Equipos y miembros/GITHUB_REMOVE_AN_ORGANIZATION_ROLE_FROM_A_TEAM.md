---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_AN_ORGANIZATION_ROLE_FROM_A_TEAM"
nombre: "Quitar un rol de organización a un equipo"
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
  - "Quitar un rol de organización a un equipo"
---

# Quitar un rol de organización a un equipo

Tool `GITHUB_REMOVE_AN_ORGANIZATION_ROLE_FROM_A_TEAM` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_AN_ORGANIZATION_ROLE_FROM_A_TEAM`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `SiberIA-Solutions` no tiene equipos (0), así que el slug `core` no existe y la operación fallaría con 404.

Retira un rol concreto al equipo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_AN_ORGANIZATION_ROLE_FROM_A_TEAM
label: Quitar un rol de organización a un equipo
description: "Retira un rol concreto al equipo."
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
  - key: role_id
    label: "Id del rol"
    type: number
    required: true
    default: 1
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> El equipo pierde los permisos de ese rol.
