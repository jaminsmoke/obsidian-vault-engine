---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_CREATE_SELF_HOSTED_RUNNER_GROUP_FOR_ORG"
nombre: "Crear un grupo de runners"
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
  - "Crear un grupo de runners"
---

# Crear un grupo de runners

Tool `GITHUB_ACTIONS_CREATE_SELF_HOSTED_RUNNER_GROUP_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_CREATE_SELF_HOSTED_RUNNER_GROUP_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que este endpoint respondería 403. `visibility` decide qué repositorios usan el grupo y las listas `runners` y `selected_repository_ids` van en `args`.

Crea un grupo de runners autohospedados en una organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_CREATE_SELF_HOSTED_RUNNER_GROUP_FOR_ORG
label: Crear un grupo de runners
description: Crea un grupo de runners autohospedados en una organización.
submit: Crear grupo
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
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
  - key: allows_public_repositories
    label: "Permitir repos públicos"
    type: checkbox
    default: "false"
args:
  selected_repository_ids:
    - 123456789
```

> [!warning] Escritura
> Un grupo con visibilidad `all` expone runners a todos los repositorios de la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
