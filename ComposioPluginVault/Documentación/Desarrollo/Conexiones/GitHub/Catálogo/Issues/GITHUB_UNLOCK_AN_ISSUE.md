---
tags:
  - composio
  - github-tool
slug: "GITHUB_UNLOCK_AN_ISSUE"
nombre: "Desbloquear conversación de un issue"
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
  - "Desbloquear conversación de un issue"
---
# Desbloquear conversación de un issue

Tool `GITHUB_UNLOCK_AN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UNLOCK_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Solo afecta al bloqueo de conversación, no al estado del issue.

Reabre la conversación de un issue previamente bloqueado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UNLOCK_AN_ISSUE
label: "Desbloquear conversación de un issue"
description: "Reabre la conversación de un issue previamente bloqueado."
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
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
