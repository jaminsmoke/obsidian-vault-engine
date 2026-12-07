---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_CUSTOM_LABELS_FROM_SELF_HOSTED_REPO_RUNNER"
nombre: "Quitar todas las etiquetas de un runner"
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
  - "Quitar todas las etiquetas de un runner"
---

# Quitar todas las etiquetas de un runner

Tool `GITHUB_REMOVE_CUSTOM_LABELS_FROM_SELF_HOSTED_REPO_RUNNER` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_CUSTOM_LABELS_FROM_SELF_HOSTED_REPO_RUNNER`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Elimina de golpe todas las etiquetas personalizadas del runner y mantiene las de por defecto (`self-hosted`, sistema y arquitectura).

Borra todas las etiquetas personalizadas de un runner de repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_CUSTOM_LABELS_FROM_SELF_HOSTED_REPO_RUNNER
label: Quitar todas las etiquetas de un runner
description: Borra todas las etiquetas personalizadas de un runner de repositorio.
submit: Quitar etiquetas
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
```

> [!warning] Escritura
> El runner solo lo seleccionarán jobs con etiquetas por defecto. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
