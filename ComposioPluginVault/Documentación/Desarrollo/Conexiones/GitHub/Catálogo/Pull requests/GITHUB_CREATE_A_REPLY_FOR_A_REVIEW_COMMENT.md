---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REPLY_FOR_A_REVIEW_COMMENT"
nombre: "Responder a un comentario de revisión"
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
  - "Responder a un comentario de revisión"
---

# Responder a un comentario de revisión

Tool `GITHUB_CREATE_A_REPLY_FOR_A_REVIEW_COMMENT` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REPLY_FOR_A_REVIEW_COMMENT`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `comment_id` es el comentario al que se responde, no el PR; la respuesta queda en el mismo hilo.

Responde a un comentario de revisión dentro de su hilo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_REPLY_FOR_A_REVIEW_COMMENT
label: Responder a un comentario de revisión
description: Responde a un comentario de revisión dentro de su hilo.
submit: Responder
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
  - key: pull_number
    label: "Número de PR"
    type: number
    required: true
    default: 1
  - key: comment_id
    label: "ID de comentario"
    type: number
    required: true
  - key: body
    label: "Respuesta"
    type: textarea
    required: true
```

> [!warning] Escritura
> Añade una respuesta visible y notifica a quien comentó. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
