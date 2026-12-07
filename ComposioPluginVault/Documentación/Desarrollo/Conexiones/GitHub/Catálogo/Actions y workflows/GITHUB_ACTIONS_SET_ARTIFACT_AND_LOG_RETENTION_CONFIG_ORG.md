---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_ARTIFACT_AND_LOG_RETENTION_CONFIG_ORG"
nombre: "Retención de artefactos y logs de la organización"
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
  - "Retención de artefactos y logs de la organización"
---

# Retención de artefactos y logs de la organización

Tool `GITHUB_ACTIONS_SET_ARTIFACT_AND_LOG_RETENTION_CONFIG_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_ARTIFACT_AND_LOG_RETENTION_CONFIG_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `days` afecta a checks, runs, estados de commit, artefactos y logs de toda la organización y no puede exceder el máximo global.

Define los días de retención de artefactos, logs y checks de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_ARTIFACT_AND_LOG_RETENTION_CONFIG_ORG
label: Retención de artefactos y logs de la organización
description: Define los días de retención de artefactos, logs y checks de la organización.
submit: Guardar retención
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: days
    label: "Días"
    type: number
    required: true
    default: "30"
```

> [!warning] Escritura
> Afecta a toda la capacidad de auditoría y a lo que queda descargable. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
