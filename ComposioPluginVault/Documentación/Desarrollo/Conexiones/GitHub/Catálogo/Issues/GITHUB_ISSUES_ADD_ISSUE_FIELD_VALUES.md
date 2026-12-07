---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_ADD_ISSUE_FIELD_VALUES"
nombre: "Añadir valores de campos a un issue"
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
  - "Añadir valores de campos a un issue"
---
# Añadir valores de campos a un issue

Tool `GITHUB_ISSUES_ADD_ISSUE_FIELD_VALUES` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_ADD_ISSUE_FIELD_VALUES`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `issue_field_values` es una lista de objetos; va en `args`, porque un campo de formulario envía texto, no un array.

Añade valores de issue fields a un issue sin reemplazar los que ya tiene.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_ADD_ISSUE_FIELD_VALUES
label: "Añadir valores de campos a un issue"
description: "Añade valores de issue fields a un issue sin reemplazar los que ya tiene."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
  issue_field_values:
    - {"issue_field_id":"IF_kwDO...","value":"alto"}
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
