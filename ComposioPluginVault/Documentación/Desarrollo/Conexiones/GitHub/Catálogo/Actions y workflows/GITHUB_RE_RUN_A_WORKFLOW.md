---
tags:
  - composio
  - github-tool
slug: "GITHUB_RE_RUN_A_WORKFLOW"
nombre: "Rerun a workflow"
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
  - "Repetir un workflow"
---

# Repetir un workflow

Tool `GITHUB_RE_RUN_A_WORKFLOW` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RE_RUN_A_WORKFLOW`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: No se ejecutó durante la documentación: requiere permiso global y confirmación.

```composio
type: form
tool: GITHUB_RE_RUN_A_WORKFLOW
label: Repetir un workflow
submit: Ejecutar
description: Vuelve a ejecutar un workflow terminado.
result: notice
fields:
- key: run_id
  label: ID de la ejecución
  type: number
  default: 1
  required: true
- key: enable_debug_logging
  label: Activar logs de depuración
  type: checkbox
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación: requiere permiso global y confirmación.
