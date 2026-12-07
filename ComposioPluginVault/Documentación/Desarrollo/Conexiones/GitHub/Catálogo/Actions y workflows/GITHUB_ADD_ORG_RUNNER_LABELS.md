---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_ORG_RUNNER_LABELS"
nombre: "Añadir etiquetas a un runner"
familia: "Actions y workflows"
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
  - "Añadir etiquetas a un runner"
---

# Añadir etiquetas a un runner

Tool `GITHUB_ADD_ORG_RUNNER_LABELS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_ORG_RUNNER_LABELS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. Las etiquetas se añaden a las existentes; `labels` es una lista y va en `args`. Los workflows las usan en `runs-on`.

Añade etiquetas personalizadas a un runner de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_ORG_RUNNER_LABELS
label: Añadir etiquetas a un runner
description: Añade etiquetas personalizadas a un runner de la organización.
submit: Añadir etiquetas
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: runner_id
    label: "ID del runner"
    type: number
    required: true
    default: "23"
args:
  labels:
    - gpu
    - linux
```

> [!warning] Escritura
> Cambia qué jobs seleccionan este runner con `runs-on`. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
