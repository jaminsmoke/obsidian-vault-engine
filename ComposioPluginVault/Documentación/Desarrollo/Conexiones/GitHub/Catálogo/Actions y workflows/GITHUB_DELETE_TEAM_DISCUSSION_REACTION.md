---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_TEAM_DISCUSSION_REACTION"
nombre: "Quitar una reacción de una discusión"
familia: "Actions y workflows"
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
  - "Quitar una reacción de una discusión"
---

# Quitar una reacción de una discusión

Tool `GITHUB_DELETE_TEAM_DISCUSSION_REACTION` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_TEAM_DISCUSSION_REACTION`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo borra reacciones propias; el número de discusión identifica el hilo dentro del equipo.

Elimina una reacción de una discusión de equipo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_TEAM_DISCUSSION_REACTION
label: Quitar una reacción de una discusión
description: Elimina una reacción de una discusión de equipo.
submit: Quitar reacción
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
  - key: discussion_number
    label: "Número de discusión"
    type: number
    required: true
    default: "1"
  - key: reaction_id
    label: "ID de la reacción"
    type: number
    required: true
    default: "123456"
```

> [!warning] Escritura
> La reacción desaparece de la discusión; es reversible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
