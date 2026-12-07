---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST"
nombre: "Borrar un comentario de revisión"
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
  - "Borrar un comentario de revisión"
---

# Borrar un comentario de revisión

Tool `GITHUB_DELETE_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente y no requiere el número de PR. El comentario desaparece del hilo sin dejar rastro del texto.

Elimina un comentario de revisión de un pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST
label: Borrar un comentario de revisión
description: Elimina un comentario de revisión de un pull request.
submit: Borrar comentario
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
```

> [!danger] Escritura
> Destructiva: borra el comentario y su contexto de la revisión sin vuelta atrás. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
