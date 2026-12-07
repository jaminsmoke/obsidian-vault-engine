---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_ISSUE_TYPE"
nombre: "Actualizar tipo de issue de la organización"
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
  - "Actualizar tipo de issue de la organización"
---
# Actualizar tipo de issue de la organización

Tool `GITHUB_UPDATE_ISSUE_TYPE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_ISSUE_TYPE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `issue_type_id`, que se obtiene con `GITHUB_LIST_ISSUE_TYPES` (parcial: exige admin de la org).

Cambia nombre, color, descripción o estado de un tipo de issue de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_ISSUE_TYPE
label: "Actualizar tipo de issue de la organización"
description: "Cambia nombre, color, descripción o estado de un tipo de issue de la organización."
submit: Ejecutar
result: notice
fields:
  - key: issue_type_id
    label: "Id del tipo"
    type: number
    required: true
    placeholder: "252853321"
  - key: name
    label: "Nombre"
    required: true
    default: Bug
  - key: is_enabled
    label: "Activo"
    type: checkbox
    required: true
    default: true
  - key: color
    label: "Color"
    type: select
    default: red
    options:
      - "gray"
      - "blue"
      - "green"
      - "yellow"
      - "orange"
      - "red"
      - "pink"
      - "purple"
  - key: description
    label: "Descripción"
    placeholder: "Un problema inesperado"
args:
  org: "SiberIA-Solutions"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
