---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_ADD_SELF_HOSTED_RUNNER_TO_GROUP_FOR_ORG"
nombre: "Añadir un runner a un grupo"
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
  - "Añadir un runner a un grupo"
---

# Añadir un runner a un grupo

Tool `GITHUB_ACTIONS_ADD_SELF_HOSTED_RUNNER_TO_GROUP_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_ADD_SELF_HOSTED_RUNNER_TO_GROUP_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. Un runner puede estar en un solo grupo; `runner_id` es el id numérico del runner, no su nombre.

Mete un runner autohospedado en un grupo de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_ADD_SELF_HOSTED_RUNNER_TO_GROUP_FOR_ORG
label: Añadir un runner a un grupo
description: Mete un runner autohospedado en un grupo de la organización.
submit: Añadir al grupo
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

> [!warning] Escritura
> El runner pasa a estar disponible para los repositorios del grupo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
