---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_SET_ISSUE_FIELD_VALUES"
nombre: "Fijar valores de campos de un issue"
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
  - "Fijar valores de campos de un issue"
---
# Fijar valores de campos de un issue

Tool `GITHUB_ISSUES_SET_ISSUE_FIELD_VALUES` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_SET_ISSUE_FIELD_VALUES`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `issue_field_values` va en `args` como lista de objetos. Reemplaza, no añade: lo que no esté en la lista se pierde.

Reemplaza el conjunto de valores de issue fields de un issue.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_SET_ISSUE_FIELD_VALUES
label: "Fijar valores de campos de un issue"
description: "Reemplaza el conjunto de valores de issue fields de un issue."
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

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Sustituye los valores actuales de los campos del issue.
