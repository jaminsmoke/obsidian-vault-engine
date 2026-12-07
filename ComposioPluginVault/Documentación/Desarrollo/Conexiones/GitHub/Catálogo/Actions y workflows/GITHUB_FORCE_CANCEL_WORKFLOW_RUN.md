---
tags:
  - composio
  - github-tool
slug: "GITHUB_FORCE_CANCEL_WORKFLOW_RUN"
nombre: "Cancelar una ejecución a la fuerza"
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
  - "Cancelar una ejecución a la fuerza"
---

# Cancelar una ejecución a la fuerza

Tool `GITHUB_FORCE_CANCEL_WORKFLOW_RUN` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_FORCE_CANCEL_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Ignora las condiciones `always()` del workflow y los pasos de limpieza pueden no ejecutarse; para runs ya terminados no hace nada.

Fuerza la cancelación de una ejecución en curso o en cola.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_FORCE_CANCEL_WORKFLOW_RUN
label: Cancelar una ejecución a la fuerza
description: Fuerza la cancelación de una ejecución en curso o en cola.
submit: Cancelar run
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

> [!warning] Escritura
> Corta el run de inmediato: los pasos de limpieza pueden quedar a medias. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
