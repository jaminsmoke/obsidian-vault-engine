---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_RUNNER_LABELS"
nombre: "Añadir etiquetas a un runner del repositorio"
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
  - "Añadir etiquetas a un runner del repositorio"
---

# Añadir etiquetas a un runner del repositorio

Tool `GITHUB_ADD_RUNNER_LABELS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_RUNNER_LABELS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Añade etiquetas a las que ya tiene el runner; `labels` es una lista y va en `args`.

Añade etiquetas personalizadas a un runner de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_RUNNER_LABELS
label: Añadir etiquetas a un runner del repositorio
description: Añade etiquetas personalizadas a un runner de un repositorio.
submit: Añadir etiquetas
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: runner_id
    label: "ID del runner"
    type: number
    required: true
    default: "23"
args:
  labels:
    - gpu
```

> [!warning] Escritura
> Cambia qué jobs seleccionan este runner con `runs-on`. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
