---
tags:
  - composio
  - github-tool
slug: "GITHUB_PROJECTS_DELETE_ITEM_FOR_USER"
nombre: "Quitar item de proyecto de usuario (variante)"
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
  - "Quitar item de proyecto de usuario (variante)"
---
# Quitar item de proyecto de usuario (variante)

Tool `GITHUB_PROJECTS_DELETE_ITEM_FOR_USER` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PROJECTS_DELETE_ITEM_FOR_USER`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Misma operación que `GITHUB_DELETE_PROJECT_ITEM_FOR_USER`.

Saca un item de un proyecto v2 de usuario. Duplica la tool de usuario con el orden de argumentos invertido.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PROJECTS_DELETE_ITEM_FOR_USER
label: "Quitar item de proyecto de usuario (variante)"
description: "Saca un item de un proyecto v2 de usuario. Duplica la tool de usuario con el orden de argumentos invertido."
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
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> El item deja de aparecer en el proyecto.
