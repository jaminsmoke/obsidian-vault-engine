---
tags:
  - composio
  - github-tool
slug: "GITHUB_DEPENDABOT_SET_REPOSITORY_RUNNER_SETTINGS"
nombre: "Elegir el runner de Dependabot"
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
  - "Elegir el runner de Dependabot"
---

# Elegir el runner de Dependabot

Tool `GITHUB_DEPENDABOT_SET_REPOSITORY_RUNNER_SETTINGS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DEPENDABOT_SET_REPOSITORY_RUNNER_SETTINGS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `labeled` usa `runner_labels` en `args`; con `standard` Dependabot usa los runners de GitHub.

Define qué runner usan las actualizaciones de Dependabot en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DEPENDABOT_SET_REPOSITORY_RUNNER_SETTINGS
label: Elegir el runner de Dependabot
description: Define qué runner usan las actualizaciones de Dependabot en un repositorio.
submit: Guardar runner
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
  - key: runner_type
    label: "Tipo de runner"
    type: select
    options:
      - "standard"
      - "labeled"
    required: true
    default: "standard"
  - key: runner_group
    label: "Grupo de runners"
args:
  runner_labels:
    - self-hosted
```

> [!warning] Escritura
> Dependabot ejecutará sus trabajos en ese runner, con sus permisos de red. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
