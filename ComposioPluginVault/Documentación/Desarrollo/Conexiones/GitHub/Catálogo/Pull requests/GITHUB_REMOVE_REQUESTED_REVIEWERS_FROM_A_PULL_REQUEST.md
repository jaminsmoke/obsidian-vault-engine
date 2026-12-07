---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_REQUESTED_REVIEWERS_FROM_A_PULL_REQUEST"
nombre: "Quitar revisores solicitados"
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
  - "Quitar revisores solicitados"
---

# Quitar revisores solicitados

Tool `GITHUB_REMOVE_REQUESTED_REVIEWERS_FROM_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_REQUESTED_REVIEWERS_FROM_A_PULL_REQUEST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `reviewers` es obligatorio y va en `args`; solo quita la solicitud, no las revisiones ya enviadas.

Cancela la solicitud de revisión de personas o equipos en un pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_REQUESTED_REVIEWERS_FROM_A_PULL_REQUEST
label: Quitar revisores solicitados
description: Cancela la solicitud de revisión de personas o equipos en un pull request.
submit: Quitar revisores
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
> Retira la solicitud de revisión sin avisar al revisor. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
