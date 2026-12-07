---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_REMOVE_SELF_HOSTED_RUNNER_FROM_GROUP_FOR_ORG"
nombre: "Quitar un runner de un grupo"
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
  - "Quitar un runner de un grupo"
---

# Quitar un runner de un grupo

Tool `GITHUB_ACTIONS_REMOVE_SELF_HOSTED_RUNNER_FROM_GROUP_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_REMOVE_SELF_HOSTED_RUNNER_FROM_GROUP_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. El runner sigue existiendo en la organización, pero sin grupo no lo usa ningún workflow.

Saca un runner autohospedado de su grupo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_REMOVE_SELF_HOSTED_RUNNER_FROM_GROUP_FOR_ORG
label: Quitar un runner de un grupo
description: Saca un runner autohospedado de su grupo.
submit: Quitar del grupo
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: runner_group_id
    label: "ID del grupo"
    required: true
    default: "1"
  - key: runner_id
    label: "ID del runner"
    required: true
    default: "23"
```

> [!danger] Escritura destructiva
> Los jobs que dependían de ese runner en el grupo quedan en cola. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
