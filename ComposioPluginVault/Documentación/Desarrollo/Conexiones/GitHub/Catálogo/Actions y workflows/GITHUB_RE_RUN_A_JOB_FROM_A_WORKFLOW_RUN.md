---
tags:
  - composio
  - github-tool
slug: "GITHUB_RE_RUN_A_JOB_FROM_A_WORKFLOW_RUN"
nombre: "Repetir un job"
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
  - "Repetir un job"
---

# Repetir un job

Tool `GITHUB_RE_RUN_A_JOB_FROM_A_WORKFLOW_RUN` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RE_RUN_A_JOB_FROM_A_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y `job_id` es el id del job, no el del run. También repite los jobs que dependen de él; `enable_debug_logging` deja logs detallados.

Vuelve a ejecutar un job concreto de un run.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RE_RUN_A_JOB_FROM_A_WORKFLOW_RUN
label: Repetir un job
description: Vuelve a ejecutar un job concreto de un run.
submit: Repetir job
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
  - key: job_id
    label: "ID del job"
    type: number
    required: true
    default: "123456789"
  - key: enable_debug_logging
    label: "Logs de depuración"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Consume cómputo otra vez y puede volver a desplegar si el job lo hace. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
