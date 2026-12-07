---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_A_PROJECT_FROM_A_TEAM"
nombre: "Quitar proyecto de un equipo"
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
  - "Quitar proyecto de un equipo"
---
# Quitar proyecto de un equipo

Tool `GITHUB_REMOVE_A_PROJECT_FROM_A_TEAM` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_A_PROJECT_FROM_A_TEAM`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Projects clásicos retirados: el endpoint responde 404.

Elimina el acceso de un equipo a un proyecto clásico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_A_PROJECT_FROM_A_TEAM
label: "Quitar proyecto de un equipo"
description: "Elimina el acceso de un equipo a un proyecto clásico."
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
args:
  org: "SiberIA-Solutions"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> El equipo pierde el acceso al proyecto.
