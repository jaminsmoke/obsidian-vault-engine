---
tags:
  - composio
  - github-tool
slug: "GITHUB_PULLS_REREQUEST_REVIEWERS"
nombre: "Volver a pedir revisión"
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
  - "Volver a pedir revisión"
---

# Volver a pedir revisión

Tool `GITHUB_PULLS_REREQUEST_REVIEWERS` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PULLS_REREQUEST_REVIEWERS`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `reviewers` va en `args`; sirve para recordar a quien ya revisó tras un cambio nuevo, no para añadir revisores nuevos.

Vuelve a solicitar revisión a quienes ya la habían hecho en el pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PULLS_REREQUEST_REVIEWERS
label: Volver a pedir revisión
description: Vuelve a solicitar revisión a quienes ya la habían hecho en el pull request.
submit: Repetir solicitud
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
> Envía una nueva notificación de revisión al equipo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
