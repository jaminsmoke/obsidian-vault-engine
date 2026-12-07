---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_DELETE_SELF_HOSTED_RUNNER_GROUP_FROM_ORG"
nombre: "Borrar un grupo de runners"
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
  - "Borrar un grupo de runners"
---

# Borrar un grupo de runners

Tool `GITHUB_ACTIONS_DELETE_SELF_HOSTED_RUNNER_GROUP_FROM_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_DELETE_SELF_HOSTED_RUNNER_GROUP_FROM_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. Los runners del grupo **no se borran**, quedan sin grupo y dejan de ser asignables hasta moverlos a otro.

Elimina un grupo de runners autohospedados de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_DELETE_SELF_HOSTED_RUNNER_GROUP_FROM_ORG
label: Borrar un grupo de runners
description: Elimina un grupo de runners autohospedados de la organización.
submit: Borrar grupo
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
```

> [!danger] Escritura destructiva
> Los workflows que usan `runs-on` con ese grupo dejan de encontrar runners. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
