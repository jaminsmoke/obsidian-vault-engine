---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_PULL_REQUEST_REVIEW"
nombre: "Editar una revisión"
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
  - "Editar una revisión"
---

# Editar una revisión

Tool `GITHUB_UPDATE_PULL_REQUEST_REVIEW` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_PULL_REQUEST_REVIEW`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo cambia el cuerpo de la revisión; el estado (aprobar, pedir cambios) no se toca desde aquí. `review_id` es el id numérico de la revisión.

Cambia el texto de una revisión ya enviada en un pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_PULL_REQUEST_REVIEW
label: Editar una revisión
description: Cambia el texto de una revisión ya enviada en un pull request.
submit: Guardar revisión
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
  - key: body
    label: "Cuerpo"
    type: textarea
    required: true
```

> [!warning] Escritura
> Modifica un comentario de revisión visible para todo el equipo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
