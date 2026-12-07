---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_REACTION_FOR_A_TEAM_DISCUSSION_COMMENT"
nombre: "Reaccionar a un comentario de discusión"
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
  - "Reaccionar a un comentario de discusión"
---

# Reaccionar a un comentario de discusión

Tool `GITHUB_CREATE_REACTION_FOR_A_TEAM_DISCUSSION_COMMENT` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_REACTION_FOR_A_TEAM_DISCUSSION_COMMENT`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Hacen falta los números de discusión **y** de comentario dentro de la misma discusión.

Añade una reacción a un comentario de una discusión de equipo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_REACTION_FOR_A_TEAM_DISCUSSION_COMMENT
label: Reaccionar a un comentario de discusión
description: Añade una reacción a un comentario de una discusión de equipo.
submit: Reaccionar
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
  - key: content
    label: "Reacción"
    type: select
    options:
      - "+1"
      - "-1"
      - "laugh"
      - "confused"
      - "heart"
      - "hooray"
      - "rocket"
      - "eyes"
    required: true
    default: "+1"
```

> [!warning] Escritura
> La reacción aparece en el comentario con tu cuenta. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
