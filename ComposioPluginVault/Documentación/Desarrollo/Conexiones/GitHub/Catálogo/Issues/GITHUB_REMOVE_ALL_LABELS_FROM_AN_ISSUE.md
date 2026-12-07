---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_ALL_LABELS_FROM_AN_ISSUE"
nombre: "Quitar todas las etiquetas"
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
  - "Quitar todas las etiquetas"
---
# Quitar todas las etiquetas

Tool `GITHUB_REMOVE_ALL_LABELS_FROM_AN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_ALL_LABELS_FROM_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. No hay forma de recuperar la lista anterior desde la nota; apúntala antes si la necesitas.

Deja el issue sin ninguna etiqueta de una sola llamada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_ALL_LABELS_FROM_AN_ISSUE
label: "Quitar todas las etiquetas"
description: "Deja el issue sin ninguna etiqueta de una sola llamada."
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
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Deja el issue sin etiquetas. La lista anterior no se guarda.
