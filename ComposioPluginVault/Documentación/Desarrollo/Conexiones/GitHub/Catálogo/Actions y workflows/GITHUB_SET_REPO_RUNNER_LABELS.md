---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_REPO_RUNNER_LABELS"
nombre: "Reemplazar etiquetas de un runner del repositorio"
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
  - "Reemplazar etiquetas de un runner del repositorio"
---

# Reemplazar etiquetas de un runner del repositorio

Tool `GITHUB_SET_REPO_RUNNER_LABELS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_REPO_RUNNER_LABELS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. **Sustituye** todas las etiquetas personalizadas del runner; `labels` va en `args`.

Define la lista completa de etiquetas de un runner de repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_REPO_RUNNER_LABELS
label: Reemplazar etiquetas de un runner del repositorio
description: Define la lista completa de etiquetas de un runner de repositorio.
submit: Guardar etiquetas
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
    - linux
```

> [!warning] Escritura
> Las etiquetas omitidas desaparecen y los jobs que las pedían dejan de encontrar el runner. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
