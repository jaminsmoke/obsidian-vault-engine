---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_AN_ISSUE"
nombre: "Update an issue"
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
  - "Actualizar una issue"
---

# Actualizar una issue

Tool `GITHUB_UPDATE_AN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: No se ejecutó durante la documentación: requiere permiso global y confirmación.

```composio
type: form
tool: GITHUB_UPDATE_AN_ISSUE
label: Actualizar una issue
submit: Ejecutar
description: Cambia título, cuerpo o estado de una issue.
result: notice
fields:
- key: issue_number
  label: Número de issue
  type: number
  default: 1
  required: true
- key: title
  label: Título
- key: body
  label: Cuerpo
  type: textarea
- key: state
  label: Estado
- key: state_reason
  label: Motivo del estado
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación: requiere permiso global y confirmación.
