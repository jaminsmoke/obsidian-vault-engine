---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_AN_ISSUE_COMMENT"
nombre: "Update an issue comment"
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
  - "Editar un comentario de issue"
---

# Editar un comentario de issue

Tool `GITHUB_UPDATE_AN_ISSUE_COMMENT` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_AN_ISSUE_COMMENT`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: No se ejecutó durante la documentación: requiere permiso global y confirmación.

```composio
type: form
tool: GITHUB_UPDATE_AN_ISSUE_COMMENT
label: Editar un comentario de issue
submit: Ejecutar
description: Actualiza el cuerpo de un comentario.
result: notice
fields:
- key: comment_id
  label: ID del comentario
  type: number
  default: 1
  required: true
- key: body
  label: Cuerpo
  type: textarea
  required: true
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación: requiere permiso global y confirmación.
