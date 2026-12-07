---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_OR_UPDATE_TEAM_PROJECT_PERMISSIONS"
nombre: "Permisos de un equipo en un proyecto"
familia: "Proyectos y milestones"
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
  - "Permisos de un equipo en un proyecto"
---
# Permisos de un equipo en un proyecto

Tool `GITHUB_ADD_OR_UPDATE_TEAM_PROJECT_PERMISSIONS` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_OR_UPDATE_TEAM_PROJECT_PERMISSIONS`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Endpoint de Projects clásicos, retirado: `project_id` es entero y la API responde 404.

Concede o cambia el permiso de un equipo sobre un proyecto clásico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_OR_UPDATE_TEAM_PROJECT_PERMISSIONS
label: "Permisos de un equipo en un proyecto"
description: "Concede o cambia el permiso de un equipo sobre un proyecto clásico."
submit: Ejecutar
result: notice
fields:
  - key: team_slug
    label: "Equipo"
    required: true
    default: core
  - key: project_id
    label: "Id del proyecto"
    type: number
    required: true
    default: 12
  - key: permission
    label: "Permiso"
    type: select
    default: read
    options:
      - "read"
      - "write"
      - "admin"
args:
  org: "SiberIA-Solutions"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Cambia quién puede ver y editar el proyecto.
