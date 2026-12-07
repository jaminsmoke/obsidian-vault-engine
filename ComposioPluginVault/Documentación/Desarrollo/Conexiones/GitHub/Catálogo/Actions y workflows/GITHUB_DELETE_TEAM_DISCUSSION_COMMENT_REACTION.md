---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_TEAM_DISCUSSION_COMMENT_REACTION"
nombre: "Quitar una reacción de un comentario de discusión"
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
  - "Quitar una reacción de un comentario de discusión"
---

# Quitar una reacción de un comentario de discusión

Tool `GITHUB_DELETE_TEAM_DISCUSSION_COMMENT_REACTION` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_TEAM_DISCUSSION_COMMENT_REACTION`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Necesita los números de discusión y de comentario además del id de la reacción.

Elimina una reacción de un comentario de discusión de equipo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_TEAM_DISCUSSION_COMMENT_REACTION
label: Quitar una reacción de un comentario de discusión
description: Elimina una reacción de un comentario de discusión de equipo.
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
  - key: comment_number
    label: "Número de comentario"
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
> La reacción se retira del comentario; es reversible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
