---
tags:
  - composio
  - github-tool
slug: "GITHUB_RE_RUN_FAILED_JOBS_FROM_A_WORKFLOW_RUN"
nombre: "Repetir los jobs fallidos"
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
  - "Repetir los jobs fallidos"
---

# Repetir los jobs fallidos

Tool `GITHUB_RE_RUN_FAILED_JOBS_FROM_A_WORKFLOW_RUN` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RE_RUN_FAILED_JOBS_FROM_A_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo funciona si el run tiene jobs en estado fallido; no repite los que ya terminaron bien.

Vuelve a ejecutar los jobs fallidos de un run y sus dependientes.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RE_RUN_FAILED_JOBS_FROM_A_WORKFLOW_RUN
label: Repetir los jobs fallidos
description: Vuelve a ejecutar los jobs fallidos de un run y sus dependientes.
submit: Repetir fallidos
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
  - key: run_id
    label: "ID del run"
    type: number
    required: true
    default: "123456789"
  - key: enable_debug_logging
    label: "Logs de depuración"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Reintenta el trabajo fallido y consume cómputo de nuevo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
