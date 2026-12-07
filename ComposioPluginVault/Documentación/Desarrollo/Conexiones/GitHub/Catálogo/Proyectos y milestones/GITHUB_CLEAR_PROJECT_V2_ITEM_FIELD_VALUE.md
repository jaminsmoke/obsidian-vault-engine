---
tags:
  - composio
  - github-tool
slug: "GITHUB_CLEAR_PROJECT_V2_ITEM_FIELD_VALUE"
nombre: "Vaciar un campo de un item"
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
  - "Vaciar un campo de un item"
---
# Vaciar un campo de un item

Tool `GITHUB_CLEAR_PROJECT_V2_ITEM_FIELD_VALUE` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CLEAR_PROJECT_V2_ITEM_FIELD_VALUE`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Los ids son de GraphQL (`ProjectV2ItemFieldValue`); sin el `fieldId` real la mutación falla.

Borra el valor de un campo concreto de un item de proyecto v2.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CLEAR_PROJECT_V2_ITEM_FIELD_VALUE
label: "Vaciar un campo de un item"
description: "Borra el valor de un campo concreto de un item de proyecto v2."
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
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Deja el campo sin valor en ese item.
