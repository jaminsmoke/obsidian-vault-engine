---
tags:
  - composio
  - github-tool
slug: "GITHUB_CANCEL_WORKFLOW_RUN"
nombre: "Cancel a workflow run"
familia: "Actions y workflows"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Cancelar una ejecución de workflow"
---

# Cancelar una ejecución de workflow

Tool `GITHUB_CANCEL_WORKFLOW_RUN` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CANCEL_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: No se ejecutó durante la documentación: requiere permiso global y confirmación.

```composio
type: form
tool: GITHUB_CANCEL_WORKFLOW_RUN
label: Cancelar una ejecución de workflow
submit: Ejecutar
description: Cancela una ejecución concreta por su identificador.
result: notice
fields:
- key: run_id
  label: ID de la ejecución
  type: number
  default: 1
  required: true
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación: requiere permiso global y confirmación.
