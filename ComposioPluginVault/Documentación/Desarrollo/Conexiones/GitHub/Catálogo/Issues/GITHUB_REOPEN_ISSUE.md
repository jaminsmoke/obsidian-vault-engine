---
tags:
  - composio
  - github-tool
slug: "GITHUB_REOPEN_ISSUE"
nombre: "Reopen an issue"
familia: "Issues"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Reabrir una issue"
---

# Reabrir una issue

Tool `GITHUB_REOPEN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REOPEN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: No se ejecutó durante la documentación: requiere permiso global y confirmación.

```composio
type: form
tool: GITHUB_REOPEN_ISSUE
label: Reabrir una issue
submit: Ejecutar
description: Reabre una issue cerrada.
result: notice
fields:
- key: issue_number
  label: Número de issue
  type: number
  default: 1
  required: true
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación: requiere permiso global y confirmación.
