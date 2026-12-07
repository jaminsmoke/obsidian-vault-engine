---
tags:
  - composio
  - github-tool
slug: "GITHUB_PULL_REQUEST_STACKS_ADD"
nombre: "Añadir PRs a una pila"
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
  - "Añadir PRs a una pila"
---

# Añadir PRs a una pila

Tool `GITHUB_PULL_REQUEST_STACKS_ADD` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PULL_REQUEST_STACKS_ADD`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `pull_requests` va en `args` y `stack_number` identifica la pila; los PRs deben pertenecer al mismo repositorio y no estar ya en otra pila.

Incorpora pull requests a una pila existente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PULL_REQUEST_STACKS_ADD
label: Añadir PRs a una pila
description: Incorpora pull requests a una pila existente.
submit: Añadir a la pila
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
  - key: stack_number
    label: "Número de pila"
    type: number
    required: true
args:
  pull_requests:
    - 3
```

> [!warning] Escritura
> Modifica el orden de fusión de la pila y la revisión de los PRs afectados. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
