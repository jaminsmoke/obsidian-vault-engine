---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_REACTION_FOR_A_RELEASE"
nombre: "Reaccionar a una release"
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
  - "Reaccionar a una release"
---

# Reaccionar a una release

Tool `GITHUB_CREATE_REACTION_FOR_A_RELEASE` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_REACTION_FOR_A_RELEASE`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `release_id` es el id numérico de la release; en releases no se admite `-1` ni `confused`.

Añade una reacción a una release del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_REACTION_FOR_A_RELEASE
label: Reaccionar a una release
description: Añade una reacción a una release del repositorio.
submit: Reaccionar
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
  - key: content
    label: "Reacción"
    type: select
    options:
      - "+1"
      - "laugh"
      - "heart"
      - "hooray"
      - "rocket"
      - "eyes"
    required: true
    default: "rocket"
```

> [!warning] Escritura
> La reacción aparece junto a la release con tu cuenta. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
