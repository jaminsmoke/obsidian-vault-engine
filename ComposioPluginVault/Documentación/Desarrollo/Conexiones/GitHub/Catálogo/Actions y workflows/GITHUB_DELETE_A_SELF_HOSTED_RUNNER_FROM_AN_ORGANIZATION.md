---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_SELF_HOSTED_RUNNER_FROM_AN_ORGANIZATION"
nombre: "Borrar un runner de la organización"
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
  - "Borrar un runner de la organización"
---

# Borrar un runner de la organización

Tool `GITHUB_DELETE_A_SELF_HOSTED_RUNNER_FROM_AN_ORGANIZATION` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_SELF_HOSTED_RUNNER_FROM_AN_ORGANIZATION`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. Elimina el registro del runner: si el proceso sigue vivo en la máquina, hay que desregistrarlo también allí o quedará huérfano.

Elimina un runner autohospedado de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_SELF_HOSTED_RUNNER_FROM_AN_ORGANIZATION
label: Borrar un runner de la organización
description: Elimina un runner autohospedado de la organización.
submit: Borrar runner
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

> [!danger] Escritura destructiva
> El runner desaparece de la organización y sus jobs en cola quedan sin asignar. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
