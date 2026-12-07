---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_UPDATE_ISSUE_TYPE_FOR_AUTHENTICATED_USER"
nombre: "Actualizar tipo de issue propio"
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
  - "Actualizar tipo de issue propio"
---
# Actualizar tipo de issue propio

Tool `GITHUB_USERS_UPDATE_ISSUE_TYPE_FOR_AUTHENTICATED_USER` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_UPDATE_ISSUE_TYPE_FOR_AUTHENTICATED_USER`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `issue_type_id` de un tipo propio; la lectura devuelve los ids reales.

Cambia nombre, color, descripción o estado de un tipo de issue propio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_USERS_UPDATE_ISSUE_TYPE_FOR_AUTHENTICATED_USER
label: "Actualizar tipo de issue propio"
description: "Cambia nombre, color, descripción o estado de un tipo de issue propio."
submit: Ejecutar
result: notice
fields:
  - key: issue_type_id
    label: "Id del tipo"
    required: true
    placeholder: "IT_kwDOBM87Yc4PEjxJ"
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
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
