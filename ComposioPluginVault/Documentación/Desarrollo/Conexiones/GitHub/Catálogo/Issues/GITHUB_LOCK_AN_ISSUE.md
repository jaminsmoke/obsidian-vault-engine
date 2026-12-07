---
tags:
  - composio
  - github-tool
slug: "GITHUB_LOCK_AN_ISSUE"
nombre: "Bloquear conversación de un issue"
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
  - "Bloquear conversación de un issue"
---
# Bloquear conversación de un issue

Tool `GITHUB_LOCK_AN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LOCK_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Bloquear impide comentar a quien no tiene permiso de escritura. El motivo va en `lock_reason`.

Bloquea la conversación de un issue con un motivo del catálogo de GitHub.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LOCK_AN_ISSUE
label: "Bloquear conversación de un issue"
description: "Bloquea la conversación de un issue con un motivo del catálogo de GitHub."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: lock_reason
    label: "Motivo"
    type: select
    default: resolved
    options:
      - "off-topic"
      - "too heated"
      - "resolved"
      - "spam"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
