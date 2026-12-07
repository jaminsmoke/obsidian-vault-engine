---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_REMOVE_SUB_ISSUE"
nombre: "Quitar sub-issue"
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
  - "Quitar sub-issue"
---
# Quitar sub-issue

Tool `GITHUB_ISSUES_REMOVE_SUB_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_REMOVE_SUB_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Operación destructiva sobre la jerarquía: el issue deja de ser sub-issue, pero no se elimina.

Desvincula un issue del padre sin borrar ninguno de los dos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_REMOVE_SUB_ISSUE
label: "Quitar sub-issue"
description: "Desvincula un issue del padre sin borrar ninguno de los dos."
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
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Desvincula el sub-issue. No se puede deshacer desde la nota; habría que volver a añadirlo.
