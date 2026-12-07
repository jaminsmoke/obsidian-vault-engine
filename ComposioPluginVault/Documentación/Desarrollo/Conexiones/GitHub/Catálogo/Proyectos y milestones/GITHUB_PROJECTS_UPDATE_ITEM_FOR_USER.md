---
tags:
  - composio
  - github-tool
slug: "GITHUB_PROJECTS_UPDATE_ITEM_FOR_USER"
nombre: "Actualizar campos de un item (usuario)"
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
  - "Actualizar campos de un item (usuario)"
---
# Actualizar campos de un item (usuario)

Tool `GITHUB_PROJECTS_UPDATE_ITEM_FOR_USER` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PROJECTS_UPDATE_ITEM_FOR_USER`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `fields` es una lista de `{id, value}`; va en `args`.

Cambia los valores de campo de un item de proyecto v2 de usuario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PROJECTS_UPDATE_ITEM_FOR_USER
label: "Actualizar campos de un item (usuario)"
description: "Cambia los valores de campo de un item de proyecto v2 de usuario."
submit: Ejecutar
result: notice
fields:
  - key: item_id
    label: "Id del item"
    type: number
    required: true
    default: 325729630
args:
  username: "jaminsmoke"
  project_number: 12
  fields: []
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
