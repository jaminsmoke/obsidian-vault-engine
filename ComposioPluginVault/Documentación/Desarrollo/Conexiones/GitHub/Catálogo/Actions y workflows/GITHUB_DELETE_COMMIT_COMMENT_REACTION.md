---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_COMMIT_COMMENT_REACTION"
nombre: "Quitar una reacción de un comentario de commit"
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
  - "Quitar una reacción de un comentario de commit"
---

# Quitar una reacción de un comentario de commit

Tool `GITHUB_DELETE_COMMIT_COMMENT_REACTION` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_COMMIT_COMMENT_REACTION`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Hacen falta el id del comentario y el de la reacción; no se puede borrar la de otra persona.

Elimina una reacción de un comentario de commit.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_COMMIT_COMMENT_REACTION
label: Quitar una reacción de un comentario de commit
description: Elimina una reacción de un comentario de commit.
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
    default: "obsidian-composio-tools"
  - key: comment_id
    label: "ID del comentario"
    type: number
    required: true
    default: "123456"
  - key: reaction_id
    label: "ID de la reacción"
    type: number
    required: true
    default: "123456"
```

> [!warning] Escritura
> La reacción se retira del comentario; es reversible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
