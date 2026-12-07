---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_USER_PROJECT_ITEM"
nombre: "Fijar un campo de un item"
familia: "Proyectos y milestones"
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
  - "Fijar un campo de un item"
---
# Fijar un campo de un item

Tool `GITHUB_UPDATE_USER_PROJECT_ITEM` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_USER_PROJECT_ITEM`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita los ids de GraphQL del proyecto, del item y del campo; `value` depende del tipo del campo.

Asigna un valor a un campo concreto de un item de proyecto v2.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_USER_PROJECT_ITEM
label: "Fijar un campo de un item"
description: "Asigna un valor a un campo concreto de un item de proyecto v2."
submit: Ejecutar
result: notice
fields:
  - key: projectId
    label: "Id del proyecto"
    required: true
    default: PVT_kwHOBM87Yc4BuNC0
  - key: itemId
    label: "Id del item"
    required: true
    default: PVTI_lAHO0zhNqPV4
  - key: fieldId
    label: "Id del campo"
    required: true
    placeholder: "PVTSSF_lAHO..."
  - key: value
    label: "Valor"
    placeholder: "Texto o id de la opción"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
