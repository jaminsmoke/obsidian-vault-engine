---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_A_LABEL_FROM_AN_ISSUE"
nombre: "Remove a label from an issue"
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
  - "Quitar una etiqueta de una issue"
---

# Quitar una etiqueta de una issue

Tool `GITHUB_REMOVE_A_LABEL_FROM_AN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_A_LABEL_FROM_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: No se ejecutó durante la documentación: requiere permiso global y confirmación.

```composio
type: form
tool: GITHUB_REMOVE_A_LABEL_FROM_AN_ISSUE
label: Quitar una etiqueta de una issue
submit: Ejecutar
description: Quita una etiqueta concreta de una issue.
result: notice
fields:
- key: issue_number
  label: Número de issue
  type: number
  default: 1
  required: true
- key: name
  label: Etiqueta
  default: "bug"
  required: true
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación: requiere permiso global y confirmación.
