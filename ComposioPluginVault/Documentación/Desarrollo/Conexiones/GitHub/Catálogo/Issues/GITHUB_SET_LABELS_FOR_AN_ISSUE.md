---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_LABELS_FOR_AN_ISSUE"
nombre: "Fijar etiquetas de un issue"
familia: "Issues"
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
  - "Fijar etiquetas de un issue"
---
# Fijar etiquetas de un issue

Tool `GITHUB_SET_LABELS_FOR_AN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_LABELS_FOR_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `labels` va en `args` como lista. Reemplaza: las etiquetas que no estén se quitan.

Reemplaza todas las etiquetas del issue por la lista indicada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_LABELS_FOR_AN_ISSUE
label: "Fijar etiquetas de un issue"
description: "Reemplaza todas las etiquetas del issue por la lista indicada."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
  labels:
    - bug
    - triage
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Sustituye la lista de etiquetas actual del issue.
