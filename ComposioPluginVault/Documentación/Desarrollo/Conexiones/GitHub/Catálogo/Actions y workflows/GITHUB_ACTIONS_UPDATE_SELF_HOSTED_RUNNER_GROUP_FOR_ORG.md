---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_UPDATE_SELF_HOSTED_RUNNER_GROUP_FOR_ORG"
nombre: "Editar un grupo de runners"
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
  - "Editar un grupo de runners"
---

# Editar un grupo de runners

Tool `GITHUB_ACTIONS_UPDATE_SELF_HOSTED_RUNNER_GROUP_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_UPDATE_SELF_HOSTED_RUNNER_GROUP_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. Cambia nombre y visibilidad del grupo; la pertenencia de runners se gestiona con las tools de miembros del grupo, no aquí.

Cambia el nombre o la visibilidad de un grupo de runners.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_UPDATE_SELF_HOSTED_RUNNER_GROUP_FOR_ORG
label: Editar un grupo de runners
description: Cambia el nombre o la visibilidad de un grupo de runners.
submit: Guardar grupo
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
  - key: name
    label: "Nombre"
    required: true
    default: "runners-linux"
  - key: visibility
    label: "Visibilidad"
    type: select
    options:
      - private
      - all
      - selected
    default: "private"
```

> [!warning] Escritura
> Cambiar la visibilidad altera qué repositorios pueden usar esos runners. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
