---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_ADD_SUB_ISSUE"
nombre: "Añadir sub-issue"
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
  - "Añadir sub-issue"
---
# Añadir sub-issue

Tool `GITHUB_ISSUES_ADD_SUB_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_ADD_SUB_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El id del sub-issue es el `id` interno de GitHub, no el número. El valor por defecto es el del issue #2 de `hibernation-harness`.

Añade un issue como sub-issue de otro por su id numérico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_ADD_SUB_ISSUE
label: "Añadir sub-issue"
description: "Añade un issue como sub-issue de otro por su id numérico."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: sub_issue_id
    label: "Id del sub-issue"
    type: number
    required: true
    default: 6738151720
  - key: replace_parent
    label: "Quitar el padre anterior"
    type: checkbox
    default: false
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
