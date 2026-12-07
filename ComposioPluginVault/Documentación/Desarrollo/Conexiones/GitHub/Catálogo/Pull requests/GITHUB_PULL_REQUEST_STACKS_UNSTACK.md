---
tags:
  - composio
  - github-tool
slug: "GITHUB_PULL_REQUEST_STACKS_UNSTACK"
nombre: "Deshacer una pila de PRs"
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
  - "Deshacer una pila de PRs"
---

# Deshacer una pila de PRs

Tool `GITHUB_PULL_REQUEST_STACKS_UNSTACK` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PULL_REQUEST_STACKS_UNSTACK`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Deshace la agrupación, no los PRs ni sus fusiones; cada PR vuelve a su estado individual.

Deshace una pila de pull requests y deja cada PR por separado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PULL_REQUEST_STACKS_UNSTACK
label: Deshacer una pila de PRs
description: Deshace una pila de pull requests y deja cada PR por separado.
submit: Deshacer pila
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
```

> [!warning] Escritura
> Rompe la secuencia de fusión acordada; los PRs siguen abiertos. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
