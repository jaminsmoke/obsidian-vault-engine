---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SET_ORGANIZATION_CODE_REVIEW_RUNNER"
nombre: "Elegir el runner de revisión de Copilot"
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
  - "Elegir el runner de revisión de Copilot"
---

# Elegir el runner de revisión de Copilot

Tool `GITHUB_COPILOT_SET_ORGANIZATION_CODE_REVIEW_RUNNER` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SET_ORGANIZATION_CODE_REVIEW_RUNNER`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `labeled` usa `runner_labels` (lista, va en `args`); `allow_repository_customization` deja que cada repositorio lo cambie.

Define qué runner ejecuta la revisión de código de Copilot en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SET_ORGANIZATION_CODE_REVIEW_RUNNER
label: Elegir el runner de revisión de Copilot
description: Define qué runner ejecuta la revisión de código de Copilot en la organización.
submit: Guardar runner
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: runner_type
    label: "Tipo de runner"
    type: select
    options:
      - "standard"
      - "labeled"
    required: true
    default: "standard"
  - key: runner_group_name
    label: "Grupo de runners"
  - key: allow_repository_customization
    label: "Permitir cambio por repositorio"
    type: checkbox
    default: "false"
args:
  runner_labels:
    - self-hosted
    - linux
```

> [!warning] Escritura
> Las revisiones de Copilot pasan a consumir esos runners y su cuota. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
