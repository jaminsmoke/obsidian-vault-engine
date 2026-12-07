---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_ASSIGNEES_FROM_AN_ISSUE"
nombre: "Quitar personas asignadas"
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
  - "Quitar personas asignadas"
---
# Quitar personas asignadas

Tool `GITHUB_REMOVE_ASSIGNEES_FROM_AN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_ASSIGNEES_FROM_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `assignees` es una lista y va en `args`; el formulario solo edita el número de issue.

Desasigna del issue a las cuentas indicadas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_ASSIGNEES_FROM_AN_ISSUE
label: "Quitar personas asignadas"
description: "Desasigna del issue a las cuentas indicadas."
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
  assignees:
    - jaminsmoke
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
