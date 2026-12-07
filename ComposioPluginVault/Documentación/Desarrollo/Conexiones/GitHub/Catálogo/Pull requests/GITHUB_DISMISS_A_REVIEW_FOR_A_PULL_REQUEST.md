---
tags:
  - composio
  - github-tool
slug: "GITHUB_DISMISS_A_REVIEW_FOR_A_PULL_REQUEST"
nombre: "Descartar una revisión"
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
  - "Descartar una revisión"
---

# Descartar una revisión

Tool `GITHUB_DISMISS_A_REVIEW_FOR_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DISMISS_A_REVIEW_FOR_A_PULL_REQUEST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Marca la revisión como descartada y **retira su aprobación**, lo que puede desbloquear una fusión que estaba retenida. El `message` queda visible en el historial.

Descarta una revisión ya enviada, anulando su aprobación o petición de cambios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DISMISS_A_REVIEW_FOR_A_PULL_REQUEST
label: Descartar una revisión
description: Descarta una revisión ya enviada, anulando su aprobación o petición de cambios.
submit: Descartar revisión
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
  - key: message
    label: "Motivo"
    type: textarea
    required: true
```

> [!danger] Escritura
> Destructiva para la revisión: anula la aprobación y puede permitir fusionar sin ella. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
