---
tags:
  - composio
  - github-tool
slug: "GITHUB_PULLS_REQUEST_COPILOT_CODE_REVIEW"
nombre: "Pedir revisión de Copilot"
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
  - "Pedir revisión de Copilot"
---

# Pedir revisión de Copilot

Tool `GITHUB_PULLS_REQUEST_COPILOT_CODE_REVIEW` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PULLS_REQUEST_COPILOT_CODE_REVIEW`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Requiere Copilot code review disponible en la cuenta u organización; `review_effort` ajusta la profundidad y consume cuota de Copilot.

Solicita una revisión automática de Copilot sobre un pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PULLS_REQUEST_COPILOT_CODE_REVIEW
label: Pedir revisión de Copilot
description: Solicita una revisión automática de Copilot sobre un pull request.
submit: Pedir a Copilot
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
  - key: review_effort
    label: "Esfuerzo"
```

> [!warning] Escritura
> Añade a Copilot como revisor y consume cuota del servicio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
