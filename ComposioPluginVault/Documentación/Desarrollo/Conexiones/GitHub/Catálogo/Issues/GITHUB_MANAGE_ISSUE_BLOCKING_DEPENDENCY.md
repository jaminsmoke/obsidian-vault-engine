---
tags:
  - composio
  - github-tool
slug: "GITHUB_MANAGE_ISSUE_BLOCKING_DEPENDENCY"
nombre: "Gestionar dependencia de bloqueo"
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
  - "Gestionar dependencia de bloqueo"
---
# Gestionar dependencia de bloqueo

Tool `GITHUB_MANAGE_ISSUE_BLOCKING_DEPENDENCY` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MANAGE_ISSUE_BLOCKING_DEPENDENCY`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `operation: remove` es destructiva. El id del issue que bloquea es el `id` interno, no el número.

Añade o quita la dependencia por la que un issue bloquea a otro, en una sola llamada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MANAGE_ISSUE_BLOCKING_DEPENDENCY
label: "Gestionar dependencia de bloqueo"
description: "Añade o quita la dependencia por la que un issue bloquea a otro, en una sola llamada."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: blocking_issue_id
    label: "Id del issue que bloquea"
    type: number
    required: true
    default: 6738151720
  - key: operation
    label: "Operación"
    type: select
    required: true
    default: add
    options:
      - "add"
      - "remove"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Con `operation: remove` se pierde la dependencia de bloqueo entre los dos issues.
