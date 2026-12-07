---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_WORKFLOW_RUN_LOGS"
nombre: "Borrar los logs de una ejecución"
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
  - "Borrar los logs de una ejecución"
---

# Borrar los logs de una ejecución

Tool `GITHUB_DELETE_WORKFLOW_RUN_LOGS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_WORKFLOW_RUN_LOGS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Mantiene el run y sus jobs visibles, pero sin logs descargables; los artefactos del run no se tocan.

Elimina los logs de una ejecución de workflow.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_WORKFLOW_RUN_LOGS
label: Borrar los logs de una ejecución
description: Elimina los logs de una ejecución de workflow.
submit: Borrar logs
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
```

> [!danger] Escritura destructiva
> Sin logs no se puede diagnosticar un fallo posterior; es irreversible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
