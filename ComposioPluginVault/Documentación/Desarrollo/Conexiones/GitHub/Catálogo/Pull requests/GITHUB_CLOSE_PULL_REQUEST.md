---
tags:
  - composio
  - github-tool
slug: "GITHUB_CLOSE_PULL_REQUEST"
nombre: "Cerrar un pull request"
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
  - "Cerrar un pull request"
---

# Cerrar un pull request

Tool `GITHUB_CLOSE_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CLOSE_PULL_REQUEST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Cerrar no borra nada: el PR se puede reabrir con `REOPEN`. `pull_number` es el número visible del PR, no su id.

Cierra un pull request abierto sin fusionarlo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CLOSE_PULL_REQUEST
label: Cerrar un pull request
description: Cierra un pull request abierto sin fusionarlo.
submit: Cerrar PR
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
  - key: pull_number
    label: "Número de PR"
    type: number
    required: true
    default: 1
```

> [!warning] Escritura
> Cierra el PR y puede interrumpir la revisión en curso; es reversible reabriéndolo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
