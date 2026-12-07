---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_PULL_REQUEST_REVIEW_COMMENT"
nombre: "Editar un comentario de revisión"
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
  - "Editar un comentario de revisión"
---

# Editar un comentario de revisión

Tool `GITHUB_UPDATE_PULL_REQUEST_REVIEW_COMMENT` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_PULL_REQUEST_REVIEW_COMMENT`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Cambia solo el texto del comentario; no mueve la línea ni el archivo al que apunta.

Edita el texto de un comentario de revisión de un pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_PULL_REQUEST_REVIEW_COMMENT
label: Editar un comentario de revisión
description: Edita el texto de un comentario de revisión de un pull request.
submit: Guardar comentario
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
  - key: body
    label: "Cuerpo"
    type: textarea
    required: true
```

> [!warning] Escritura
> Reescribe un comentario ya publicado; el historial de edición queda visible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
