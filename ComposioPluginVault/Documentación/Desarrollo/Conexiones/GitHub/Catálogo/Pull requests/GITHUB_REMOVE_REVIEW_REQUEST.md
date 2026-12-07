---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_REVIEW_REQUEST"
nombre: "Cancelar una solicitud de revisión"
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
  - "Cancelar una solicitud de revisión"
---

# Cancelar una solicitud de revisión

Tool `GITHUB_REMOVE_REVIEW_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_REVIEW_REQUEST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente y funciona igual que la variante anterior; `reviewers` va en `args`.

Elimina una solicitud de revisión pendiente de un pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_REVIEW_REQUEST
label: Cancelar una solicitud de revisión
description: Elimina una solicitud de revisión pendiente de un pull request.
submit: Cancelar solicitud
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
args:
  reviewers:
    - jaminsmoke
```

> [!warning] Escritura
> Cancela la revisión pendiente y puede dejar el PR sin revisores. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
