---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST"
nombre: "Comentar en una línea del diff"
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
  - "Comentar en una línea del diff"
---

# Comentar en una línea del diff

Tool `GITHUB_CREATE_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Exige `commit_id` y `path`, y la línea debe existir en el diff de ese commit; `side` elige LEFT o RIGHT. `subject_type: file` comenta el archivo entero.

Añade un comentario de revisión sobre un archivo o una línea del diff.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_REVIEW_COMMENT_FOR_A_PULL_REQUEST
label: Comentar en una línea del diff
description: Añade un comentario de revisión sobre un archivo o una línea del diff.
submit: Comentar línea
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
  - key: commit_id
    label: "SHA del commit"
    required: true
  - key: path
    label: "Ruta del archivo"
    required: true
    default: "README.md"
  - key: body
    label: "Cuerpo"
    type: textarea
    required: true
  - key: line
    label: "Línea"
    type: number
  - key: side
    label: "Lado"
    type: select
    options:
      - RIGHT
      - LEFT
    default: "RIGHT"
```

> [!warning] Escritura
> Publica un comentario visible en la revisión y notifica al autor. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
