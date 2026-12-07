---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_REACTION_FOR_AN_ISSUE_COMMENT"
nombre: "Reaccionar a un comentario"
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
  - "Reaccionar a un comentario"
---
# Reaccionar a un comentario

Tool `GITHUB_CREATE_REACTION_FOR_AN_ISSUE_COMMENT` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_REACTION_FOR_AN_ISSUE_COMMENT`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `comment_id` real del comentario; el issue no basta.

Añade una reacción del catálogo a un comentario de issue.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_REACTION_FOR_AN_ISSUE_COMMENT
label: "Reaccionar a un comentario"
description: "Añade una reacción del catálogo a un comentario de issue."
submit: Ejecutar
result: notice
fields:
  - key: comment_id
    label: "Id del comentario"
    type: number
    required: true
    placeholder: "7435516777"
  - key: content
    label: "Reacción"
    type: select
    required: true
    default: +1
    options:
      - "+1"
      - "-1"
      - "laugh"
      - "confused"
      - "heart"
      - "hooray"
      - "rocket"
      - "eyes"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
