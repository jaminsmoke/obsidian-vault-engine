---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_REMOVE_DEPENDENCY_BLOCKED_BY"
nombre: "Quitar blocker"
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
  - "Quitar blocker"
---
# Quitar blocker

Tool `GITHUB_ISSUES_REMOVE_DEPENDENCY_BLOCKED_BY` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_REMOVE_DEPENDENCY_BLOCKED_BY`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `issue_id` viaja como texto aunque sea un id numérico. Quitar el blocker puede desbloquear trabajo que aún no estaba listo.

Quita el issue que bloquea a otro, dejándolo sin esa dependencia.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_REMOVE_DEPENDENCY_BLOCKED_BY
label: "Quitar blocker"
description: "Quita el issue que bloquea a otro, dejándolo sin esa dependencia."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: issue_id
    label: "Id del issue que bloquea"
    required: true
    default: 6738151720
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Elimina la dependencia que impedía avanzar con el issue.
