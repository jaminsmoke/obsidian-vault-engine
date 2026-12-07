---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_SELF_HOSTED_RUNNER_FROM_A_REPOSITORY"
nombre: "Borrar un runner del repositorio"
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
  - "Borrar un runner del repositorio"
---

# Borrar un runner del repositorio

Tool `GITHUB_DELETE_A_SELF_HOSTED_RUNNER_FROM_A_REPOSITORY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_SELF_HOSTED_RUNNER_FROM_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Quita el runner del repositorio; el proceso en la máquina sigue corriendo hasta que se desregistre o se pare a mano.

Elimina un runner autohospedado de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_SELF_HOSTED_RUNNER_FROM_A_REPOSITORY
label: Borrar un runner del repositorio
description: Elimina un runner autohospedado de un repositorio.
submit: Borrar runner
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

> [!danger] Escritura destructiva
> Los jobs en cola para ese runner se quedan esperando. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
