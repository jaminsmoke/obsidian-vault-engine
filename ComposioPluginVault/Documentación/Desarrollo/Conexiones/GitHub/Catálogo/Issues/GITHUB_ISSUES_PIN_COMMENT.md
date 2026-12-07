---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_PIN_COMMENT"
nombre: "Fijar comentario"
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
  - "Fijar comentario"
---
# Fijar comentario

Tool `GITHUB_ISSUES_PIN_COMMENT` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_PIN_COMMENT`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `comment_id` real; el issue solo puede tener un comentario fijado a la vez.

Fija un comentario en la cabecera del issue.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_PIN_COMMENT
label: "Fijar comentario"
description: "Fija un comentario en la cabecera del issue."
submit: Ejecutar
result: notice
fields:
  - key: comment_id
    label: "Id del comentario"
    required: true
    placeholder: "7435516777"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
