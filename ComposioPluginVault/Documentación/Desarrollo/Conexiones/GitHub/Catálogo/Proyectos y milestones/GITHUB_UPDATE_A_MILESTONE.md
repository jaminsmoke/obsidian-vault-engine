---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_MILESTONE"
nombre: "Actualizar milestone"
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
  - "Actualizar milestone"
---
# Actualizar milestone

Tool `GITHUB_UPDATE_A_MILESTONE` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_MILESTONE`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Para cerrar un milestone basta `state: closed`; `due_on` espera ISO 8601.

Cambia título, descripción, estado o fecha límite de un milestone.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_MILESTONE
label: "Actualizar milestone"
description: "Cambia título, descripción, estado o fecha límite de un milestone."
submit: Ejecutar
result: notice
fields:
  - key: milestone_number
    label: "Número de milestone"
    type: number
    required: true
    default: 1
  - key: title
    label: "Título"
  - key: description
    label: "Descripción"
    type: textarea
  - key: due_on
    label: "Fecha límite"
    type: date
  - key: state
    label: "Estado"
    type: select
    default: open
    options:
      - "open"
      - "closed"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
