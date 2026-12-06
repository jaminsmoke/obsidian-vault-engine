---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_WORKFLOW_DISPATCH_EVENT"
nombre: "Create a workflow dispatch event"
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
  - "Lanzar un workflow"
---

# Lanzar un workflow

Tool `GITHUB_CREATE_A_WORKFLOW_DISPATCH_EVENT` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_WORKFLOW_DISPATCH_EVENT`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: No se ejecutó durante la documentación: requiere permiso global y confirmación.

```composio
type: form
tool: GITHUB_CREATE_A_WORKFLOW_DISPATCH_EVENT
label: Lanzar un workflow
submit: Ejecutar
description: Lanza un workflow que admita workflow_dispatch.
result: notice
fields:
- key: workflow_id
  label: Workflow
  default: "ci.yml"
  required: true
- key: ref
  label: Rama o tag
  default: "main"
  required: true
- key: inputs
  label: Entradas JSON
  type: textarea
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación: requiere permiso global y confirmación.
