---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_REACTION_FOR_A_COMMIT_COMMENT"
nombre: "Reaccionar a un comentario de commit"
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
  - "Reaccionar a un comentario de commit"
---

# Reaccionar a un comentario de commit

Tool `GITHUB_CREATE_REACTION_FOR_A_COMMIT_COMMENT` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_REACTION_FOR_A_COMMIT_COMMENT`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `comment_id` es el id del comentario de commit, no el SHA; una segunda reacción igual es idempotente.

Añade una reacción a un comentario de commit.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_REACTION_FOR_A_COMMIT_COMMENT
label: Reaccionar a un comentario de commit
description: Añade una reacción a un comentario de commit.
submit: Reaccionar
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
> La reacción se publica con tu cuenta en el comentario. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
