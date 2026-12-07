---
tags:
  - composio
  - github-tool
slug: "GITHUB_CLEAR_SELF_HOSTED_RUNNER_ORG_LABELS"
nombre: "Quitar las etiquetas de un runner"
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
  - "Quitar las etiquetas de un runner"
---

# Quitar las etiquetas de un runner

Tool `GITHUB_CLEAR_SELF_HOSTED_RUNNER_ORG_LABELS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CLEAR_SELF_HOSTED_RUNNER_ORG_LABELS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. Elimina todas las etiquetas personalizadas del runner; las etiquetas por defecto se mantienen.

Borra todas las etiquetas personalizadas de un runner de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CLEAR_SELF_HOSTED_RUNNER_ORG_LABELS
label: Quitar las etiquetas de un runner
description: Borra todas las etiquetas personalizadas de un runner de la organización.
submit: Quitar etiquetas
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
```

> [!warning] Escritura
> Los jobs que pedían esas etiquetas dejan de seleccionar el runner; es reversible volviendo a añadirlas. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
