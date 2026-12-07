---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_PROJECT_CARD"
nombre: "Actualizar tarjeta de proyecto"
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
  - "Actualizar tarjeta de proyecto"
---
# Actualizar tarjeta de proyecto

Tool `GITHUB_UPDATE_PROJECT_CARD` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_PROJECT_CARD`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Projects clásicos retirados.

Cambia la nota de una tarjeta o la archiva.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_PROJECT_CARD
label: "Actualizar tarjeta de proyecto"
description: "Cambia la nota de una tarjeta o la archiva."
submit: Ejecutar
result: notice
fields:
  - key: card_id
    label: "Id de la tarjeta"
    type: number
    required: true
    default: 1
  - key: note
    label: "Nota"
    type: textarea
  - key: archived
    label: "Archivar"
    type: checkbox
    default: false
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
