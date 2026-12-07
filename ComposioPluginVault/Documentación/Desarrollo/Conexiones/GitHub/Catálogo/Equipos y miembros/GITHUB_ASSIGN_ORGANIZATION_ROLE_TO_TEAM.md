---
tags:
  - composio
  - github-tool
slug: "GITHUB_ASSIGN_ORGANIZATION_ROLE_TO_TEAM"
nombre: "Asignar un rol de organización a un equipo"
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
  - "Asignar un rol de organización a un equipo"
---

# Asignar un rol de organización a un equipo

Tool `GITHUB_ASSIGN_ORGANIZATION_ROLE_TO_TEAM` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ASSIGN_ORGANIZATION_ROLE_TO_TEAM`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El rol 1 no existe en la organización, así que hoy respondería 404.

Da al equipo un rol de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ASSIGN_ORGANIZATION_ROLE_TO_TEAM
label: Asignar un rol de organización a un equipo
description: "Da al equipo un rol de la organización."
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

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
