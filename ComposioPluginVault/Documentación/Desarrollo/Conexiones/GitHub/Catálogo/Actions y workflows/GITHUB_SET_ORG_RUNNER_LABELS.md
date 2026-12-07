---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_ORG_RUNNER_LABELS"
nombre: "Reemplazar las etiquetas de un runner"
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
  - "Reemplazar las etiquetas de un runner"
---

# Reemplazar las etiquetas de un runner

Tool `GITHUB_SET_ORG_RUNNER_LABELS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_ORG_RUNNER_LABELS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. **Sustituye** todas las etiquetas personalizadas: `labels` es una lista que va en `args`. Las etiquetas por defecto del runner no se tocan.

Define la lista completa de etiquetas de un runner de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_ORG_RUNNER_LABELS
label: Reemplazar las etiquetas de un runner
description: Define la lista completa de etiquetas de un runner de la organización.
submit: Guardar etiquetas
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
> Las etiquetas omitidas desaparecen y los jobs que las pedían dejan de encontrar el runner. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
