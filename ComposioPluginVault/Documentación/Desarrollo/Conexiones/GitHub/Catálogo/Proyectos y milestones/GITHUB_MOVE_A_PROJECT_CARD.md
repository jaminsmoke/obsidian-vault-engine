---
tags:
  - composio
  - github-tool
slug: "GITHUB_MOVE_A_PROJECT_CARD"
nombre: "Mover tarjeta de proyecto"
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
  - "Mover tarjeta de proyecto"
---
# Mover tarjeta de proyecto

Tool `GITHUB_MOVE_A_PROJECT_CARD` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MOVE_A_PROJECT_CARD`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Projects clásicos retirados.

Mueve una tarjeta a otra posición o columna de un proyecto clásico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MOVE_A_PROJECT_CARD
label: "Mover tarjeta de proyecto"
description: "Mueve una tarjeta a otra posición o columna de un proyecto clásico."
submit: Ejecutar
result: notice
fields:
  - key: card_id
    label: "Id de la tarjeta"
    type: number
    required: true
    default: 1
  - key: position
    label: "Posición"
    required: true
    default: top
    placeholder: "top, bottom o after:<id>"
  - key: column_id
    label: "Columna destino"
    type: number
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
