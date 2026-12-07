---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_REMOVE_RELATES_TO"
nombre: "Quitar issue relacionado"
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
  - "Quitar issue relacionado"
---
# Quitar issue relacionado

Tool `GITHUB_ISSUES_REMOVE_RELATES_TO` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_REMOVE_RELATES_TO`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Solo quita la relación; ninguno de los dos issues se modifica.

Elimina la relación entre dos issues sin tocar su contenido.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_REMOVE_RELATES_TO
label: "Quitar issue relacionado"
description: "Elimina la relación entre dos issues sin tocar su contenido."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: issue_id
    label: "Id del issue relacionado"
    type: number
    required: true
    default: 6738151720
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Rompe la relación declarada entre los dos issues.
