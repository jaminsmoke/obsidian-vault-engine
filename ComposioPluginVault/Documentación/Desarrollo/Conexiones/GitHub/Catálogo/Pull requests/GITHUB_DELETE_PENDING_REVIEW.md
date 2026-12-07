---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_PENDING_REVIEW"
nombre: "Borrar una revisión pendiente"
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
  - "Borrar una revisión pendiente"
---

# Borrar una revisión pendiente

Tool `GITHUB_DELETE_PENDING_REVIEW` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_PENDING_REVIEW`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo elimina revisiones en estado PENDING del propio usuario; una revisión ya enviada no se borra, se descarta con `DISMISS`.

Descarta una revisión pendiente que aún no se ha enviado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_PENDING_REVIEW
label: Borrar una revisión pendiente
description: Descarta una revisión pendiente que aún no se ha enviado.
submit: Borrar borrador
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
  - key: review_id
    label: "ID de revisión"
    type: number
    required: true
```

> [!danger] Escritura
> Destructiva: pierde los comentarios que estuvieran en la revisión pendiente. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
