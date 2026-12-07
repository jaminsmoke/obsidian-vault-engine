---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_RELEASE_REACTION"
nombre: "Quitar una reacción de una release"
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
  - "Quitar una reacción de una release"
---

# Quitar una reacción de una release

Tool `GITHUB_DELETE_A_RELEASE_REACTION` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_RELEASE_REACTION`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `reaction_id` es el id de la reacción, no el de la release ni el tipo; solo puedes borrar las tuyas.

Elimina una reacción concreta de una release.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_RELEASE_REACTION
label: Quitar una reacción de una release
description: Elimina una reacción concreta de una release.
submit: Quitar reacción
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
  - key: release_id
    label: "ID de la release"
    type: number
    required: true
    default: "123456"
  - key: reaction_id
    label: "ID de la reacción"
    type: number
    required: true
    default: "123456"
```

> [!warning] Escritura
> La reacción desaparece de la release; es reversible volviendo a añadirla. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
