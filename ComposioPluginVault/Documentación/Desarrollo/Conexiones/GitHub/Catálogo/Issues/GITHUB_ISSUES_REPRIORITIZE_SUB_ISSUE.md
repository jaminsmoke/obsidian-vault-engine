---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_REPRIORITIZE_SUB_ISSUE"
nombre: "Reordenar sub-issue"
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
  - "Reordenar sub-issue"
---
# Reordenar sub-issue

Tool `GITHUB_ISSUES_REPRIORITIZE_SUB_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_REPRIORITIZE_SUB_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el id del sub-issue y el id de la referencia (`after_id` o `before_id`). El valor por defecto mueve el #2.

Mueve un sub-issue antes o después de otro dentro del padre.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_REPRIORITIZE_SUB_ISSUE
label: "Reordenar sub-issue"
description: "Mueve un sub-issue antes o después de otro dentro del padre."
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
  - key: after_id
    label: "Después de (id)"
    type: number
    placeholder: "6738151063"
  - key: before_id
    label: "Antes de (id)"
    type: number
    placeholder: "6738152206"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
