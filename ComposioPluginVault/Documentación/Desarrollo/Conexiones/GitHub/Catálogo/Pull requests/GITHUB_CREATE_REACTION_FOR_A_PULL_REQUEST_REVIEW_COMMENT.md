---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_REACTION_FOR_A_PULL_REQUEST_REVIEW_COMMENT"
nombre: "Reaccionar a un comentario de revisión"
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
  - "Reaccionar a un comentario de revisión"
---

# Reaccionar a un comentario de revisión

Tool `GITHUB_CREATE_REACTION_FOR_A_PULL_REQUEST_REVIEW_COMMENT` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_REACTION_FOR_A_PULL_REQUEST_REVIEW_COMMENT`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `content` solo admite las ocho reacciones de GitHub; reaccionar dos veces con la misma devuelve 200 sin duplicar.

Añade una reacción de emoji a un comentario de revisión.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_REACTION_FOR_A_PULL_REQUEST_REVIEW_COMMENT
label: Reaccionar a un comentario de revisión
description: Añade una reacción de emoji a un comentario de revisión.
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
    default: "PersonalBar"
  - key: comment_id
    label: "ID de comentario"
    type: number
    required: true
  - key: content
    label: "Reacción"
    type: select
    options:
      - +1
      - -1
      - laugh
      - confused
      - heart
      - hooray
      - rocket
      - eyes
    required: true
    default: "+1"
```

> [!warning] Escritura
> Publica una reacción visible con tu cuenta en el comentario. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
