---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_ARTIFACT_AND_LOG_RETENTION_CONFIG_REPO"
nombre: "Fijar la retención de artefactos y logs"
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
  - "Fijar la retención de artefactos y logs"
---

# Fijar la retención de artefactos y logs

Tool `GITHUB_ACTIONS_SET_ARTIFACT_AND_LOG_RETENTION_CONFIG_REPO` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_ARTIFACT_AND_LOG_RETENTION_CONFIG_REPO`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `days` afecta a checks, runs, estados de commit, artefactos y logs del repositorio; el cambio se aplica a lo que se genere a partir de entonces.

Define los días que se conservan artefactos, logs y checks del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_ARTIFACT_AND_LOG_RETENTION_CONFIG_REPO
label: Fijar la retención de artefactos y logs
description: Define los días que se conservan artefactos, logs y checks del repositorio.
submit: Guardar retención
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
  - key: days
    label: "Días"
    type: number
    required: true
    default: "30"
```

> [!warning] Escritura
> Afecta a toda la retención de Actions del repositorio y a lo que se puede auditar después. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
