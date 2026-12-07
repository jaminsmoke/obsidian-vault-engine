---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_ADD_RELATES_TO"
nombre: "Añadir issue relacionado"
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
  - "Añadir issue relacionado"
---
# Añadir issue relacionado

Tool `GITHUB_ISSUES_ADD_RELATES_TO` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_ADD_RELATES_TO`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El id del otro issue es el `id` interno, no el número.

Declara que dos issues están relacionados, sin dependencia entre ellos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_ADD_RELATES_TO
label: "Añadir issue relacionado"
description: "Declara que dos issues están relacionados, sin dependencia entre ellos."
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

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
