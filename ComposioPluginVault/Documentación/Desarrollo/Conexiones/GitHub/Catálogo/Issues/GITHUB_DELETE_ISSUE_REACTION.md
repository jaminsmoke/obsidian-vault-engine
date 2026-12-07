---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_ISSUE_REACTION"
nombre: "Quitar reacción de un issue"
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
  - "Quitar reacción de un issue"
---
# Quitar reacción de un issue

Tool `GITHUB_DELETE_ISSUE_REACTION` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_ISSUE_REACTION`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `reaction_id`, que no aparece en el issue sino en la lista de reacciones.

Elimina una reacción concreta de un issue por su id.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_ISSUE_REACTION
label: "Quitar reacción de un issue"
description: "Elimina una reacción concreta de un issue por su id."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: reaction_id
    label: "Id de la reacción"
    type: number
    required: true
    placeholder: "718620925"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra la reacción indicada de forma permanente.
