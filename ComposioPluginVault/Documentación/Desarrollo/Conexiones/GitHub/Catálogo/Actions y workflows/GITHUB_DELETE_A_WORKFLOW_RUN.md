---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_WORKFLOW_RUN"
nombre: "Borrar una ejecución"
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
  - "Borrar una ejecución"
---

# Borrar una ejecución

Tool `GITHUB_DELETE_A_WORKFLOW_RUN` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Borra el run con sus jobs, pasos y logs; los checks asociados al commit dejan de mostrarlo.

Elimina una ejecución de workflow de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_WORKFLOW_RUN
label: Borrar una ejecución
description: Elimina una ejecución de workflow de un repositorio.
submit: Borrar ejecución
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
> Se pierde el historial de ese run y sus logs. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
