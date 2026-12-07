---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_REACTION_FOR_AN_ISSUE"
nombre: "Reaccionar a un issue"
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
  - "Reaccionar a un issue"
---
# Reaccionar a un issue

Tool `GITHUB_CREATE_REACTION_FOR_AN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_REACTION_FOR_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Cada cuenta puede poner una reacción de cada tipo por issue; repetirla devuelve la existente.

Añade una reacción del catálogo de GitHub a un issue.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_REACTION_FOR_AN_ISSUE
label: "Reaccionar a un issue"
description: "Añade una reacción del catálogo de GitHub a un issue."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: content
    label: "Reacción"
    type: select
    required: true
    default: +1
    options:
      - "+1"
      - "-1"
      - "laugh"
      - "confused"
      - "heart"
      - "hooray"
      - "rocket"
      - "eyes"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
