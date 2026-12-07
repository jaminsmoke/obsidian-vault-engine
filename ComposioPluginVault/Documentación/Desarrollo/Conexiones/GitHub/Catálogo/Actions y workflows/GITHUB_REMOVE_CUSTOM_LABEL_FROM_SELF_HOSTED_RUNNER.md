---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_CUSTOM_LABEL_FROM_SELF_HOSTED_RUNNER"
nombre: "Quitar una etiqueta a un runner"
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
  - "Quitar una etiqueta a un runner"
---

# Quitar una etiqueta a un runner

Tool `GITHUB_REMOVE_CUSTOM_LABEL_FROM_SELF_HOSTED_RUNNER` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_CUSTOM_LABEL_FROM_SELF_HOSTED_RUNNER`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. Borra una etiqueta personalizada por nombre en un runner de la organización; las etiquetas por defecto no se pueden quitar.

Elimina una etiqueta concreta de un runner autohospedado de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_CUSTOM_LABEL_FROM_SELF_HOSTED_RUNNER
label: Quitar una etiqueta a un runner
description: Elimina una etiqueta concreta de un runner autohospedado de la organización.
submit: Quitar etiqueta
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
  - key: name
    label: "Etiqueta"
    required: true
    default: "gpu"
```

> [!warning] Escritura
> Los jobs que piden esa etiqueta dejan de seleccionar el runner; es reversible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
