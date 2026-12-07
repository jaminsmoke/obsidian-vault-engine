---
tags:
  - composio
  - github-tool
slug: "GITHUB_APPROVE_WORKFLOW_RUN_FOR_FORK_PULL_REQUEST"
nombre: "Aprobar un workflow de un fork"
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
  - "Aprobar un workflow de un fork"
---

# Aprobar un workflow de un fork

Tool `GITHUB_APPROVE_WORKFLOW_RUN_FOR_FORK_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_APPROVE_WORKFLOW_RUN_FOR_FORK_PULL_REQUEST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Aprueba la ejecución de un workflow que viene de un fork y **ejecuta código no confiable** con los secretos del repositorio. `run_id` es el id de la ejecución, no el del PR.

Autoriza la ejecución de un workflow pendiente de aprobación en un PR de fork.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_APPROVE_WORKFLOW_RUN_FOR_FORK_PULL_REQUEST
label: Aprobar un workflow de un fork
description: Autoriza la ejecución de un workflow pendiente de aprobación en un PR de fork.
submit: Aprobar ejecución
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
  - key: run_id
    label: "ID de ejecución"
    type: number
    required: true
```

> [!danger] Escritura
> Destructiva para la seguridad: permite que código de un fork se ejecute con los secretos del repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
