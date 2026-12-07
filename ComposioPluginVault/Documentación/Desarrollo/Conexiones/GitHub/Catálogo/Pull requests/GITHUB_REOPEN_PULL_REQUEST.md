---
tags:
  - composio
  - github-tool
slug: "GITHUB_REOPEN_PULL_REQUEST"
nombre: "Reabrir un pull request"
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
  - "Reabrir un pull request"
---

# Reabrir un pull request

Tool `GITHUB_REOPEN_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REOPEN_PULL_REQUEST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo funciona con PRs cerrados sin fusionar; si la rama de origen se borró, la API responde 422.

Reabre un pull request que se había cerrado sin fusionar.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REOPEN_PULL_REQUEST
label: Reabrir un pull request
description: Reabre un pull request que se había cerrado sin fusionar.
submit: Reabrir PR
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
> Devuelve el PR a la cola de revisión y puede disparar workflows de nuevo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
