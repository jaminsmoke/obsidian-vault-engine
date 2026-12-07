---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_PULL_REQUEST_COMMENT_REACTION"
nombre: "Quitar una reacción a un comentario"
familia: "Pull requests"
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
  - "Quitar una reacción a un comentario"
---

# Quitar una reacción a un comentario

Tool `GITHUB_DELETE_PULL_REQUEST_COMMENT_REACTION` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_PULL_REQUEST_COMMENT_REACTION`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `reaction_id` es el id de la reacción, no del comentario; solo se puede quitar una reacción propia.

Elimina una reacción concreta de un comentario de pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_PULL_REQUEST_COMMENT_REACTION
label: Quitar una reacción a un comentario
description: Elimina una reacción concreta de un comentario de pull request.
submit: Quitar reacción
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: comment_id
    label: "ID de comentario"
    type: number
    required: true
  - key: reaction_id
    label: "ID de reacción"
    type: number
    required: true
```

> [!warning] Escritura
> Retira una reacción del historial del comentario; es reversible volviendo a reaccionar. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
