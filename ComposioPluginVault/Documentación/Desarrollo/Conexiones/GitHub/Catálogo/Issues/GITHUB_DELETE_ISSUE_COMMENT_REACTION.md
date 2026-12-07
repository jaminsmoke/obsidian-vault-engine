---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_ISSUE_COMMENT_REACTION"
nombre: "Quitar reacción de un comentario"
familia: "Issues"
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
  - "Quitar reacción de un comentario"
---
# Quitar reacción de un comentario

Tool `GITHUB_DELETE_ISSUE_COMMENT_REACTION` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_ISSUE_COMMENT_REACTION`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita `comment_id` y `reaction_id` reales.

Elimina una reacción concreta de un comentario de issue.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_ISSUE_COMMENT_REACTION
label: "Quitar reacción de un comentario"
description: "Elimina una reacción concreta de un comentario de issue."
submit: Ejecutar
result: notice
fields:
  - key: comment_id
    label: "Id del comentario"
    type: number
    required: true
    placeholder: "7435516777"
  - key: reaction_id
    label: "Id de la reacción"
    type: number
    required: true
    placeholder: "494699872"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra la reacción indicada de forma permanente.
