---
tags:
  - composio
  - github-tool
slug: "GITHUB_MOVE_A_PROJECT_COLUMN"
nombre: "Mover columna de proyecto"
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
  - "Mover columna de proyecto"
---
# Mover columna de proyecto

Tool `GITHUB_MOVE_A_PROJECT_COLUMN` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MOVE_A_PROJECT_COLUMN`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Projects clásicos retirados.

Reordena una columna de un proyecto clásico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MOVE_A_PROJECT_COLUMN
label: "Mover columna de proyecto"
description: "Reordena una columna de un proyecto clásico."
submit: Ejecutar
result: notice
fields:
  - key: column_id
    label: "Id de la columna"
    type: number
    required: true
    default: 1
  - key: position
    label: "Posición"
    required: true
    default: last
    placeholder: "first, last o after:<id>"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
