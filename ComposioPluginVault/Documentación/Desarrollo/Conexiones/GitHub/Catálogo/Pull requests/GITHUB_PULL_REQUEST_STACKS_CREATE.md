---
tags:
  - composio
  - github-tool
slug: "GITHUB_PULL_REQUEST_STACKS_CREATE"
nombre: "Crear una pila de PRs"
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
  - "Crear una pila de PRs"
---

# Crear una pila de PRs

Tool `GITHUB_PULL_REQUEST_STACKS_CREATE` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PULL_REQUEST_STACKS_CREATE`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `pull_requests` es la lista ordenada de números de PR y va en `args`; la pila agrupa PRs que se fusionan en cadena.

Crea una pila ordenada de pull requests para fusionarlos en secuencia.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PULL_REQUEST_STACKS_CREATE
label: Crear una pila de PRs
description: Crea una pila ordenada de pull requests para fusionarlos en secuencia.
submit: Crear pila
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
args:
  pull_requests:
    - 1
    - 2
```

> [!warning] Escritura
> Agrupa PRs y cambia cómo se revisan y fusionan; deshacerlo requiere `UNSTACK`. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
