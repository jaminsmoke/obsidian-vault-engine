---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_ALL_ORGANIZATION_ROLES_FOR_A_TEAM"
nombre: "Quitar todos los roles de un equipo"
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
  - "Quitar todos los roles de un equipo"
---

# Quitar todos los roles de un equipo

Tool `GITHUB_REMOVE_ALL_ORGANIZATION_ROLES_FOR_A_TEAM` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_ALL_ORGANIZATION_ROLES_FOR_A_TEAM`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `SiberIA-Solutions` no tiene equipos (0), así que el slug `core` no existe y la operación fallaría con 404.

Elimina todos los roles de organización asignados al equipo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_ALL_ORGANIZATION_ROLES_FOR_A_TEAM
label: Quitar todos los roles de un equipo
description: "Elimina todos los roles de organización asignados al equipo."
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
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> El equipo pierde todos sus permisos de organización.
