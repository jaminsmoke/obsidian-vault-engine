---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_DELETE_ISSUE_FIELD_VALUE"
nombre: "Borrar valor de campo de un issue"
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
  - "Borrar valor de campo de un issue"
---
# Borrar valor de campo de un issue

Tool `GITHUB_ISSUES_DELETE_ISSUE_FIELD_VALUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_DELETE_ISSUE_FIELD_VALUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `issue_field_id` real del campo, no su nombre.

Quita del issue el valor de un campo personalizado concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_DELETE_ISSUE_FIELD_VALUE
label: "Borrar valor de campo de un issue"
description: "Quita del issue el valor de un campo personalizado concreto."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: issue_field_id
    label: "Id del campo"
    required: true
    placeholder: "IF_kwDO..."
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra el valor del campo en ese issue.
