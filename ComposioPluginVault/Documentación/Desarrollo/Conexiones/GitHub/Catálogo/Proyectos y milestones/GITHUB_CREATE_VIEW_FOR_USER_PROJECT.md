---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_VIEW_FOR_USER_PROJECT"
nombre: "Crear vista en un proyecto"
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
  - "Crear vista en un proyecto"
---
# Crear vista en un proyecto

Tool `GITHUB_CREATE_VIEW_FOR_USER_PROJECT` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_VIEW_FOR_USER_PROJECT`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `user_id` es el id numérico de la cuenta (80690017), no el login. `visible_fields` va en `args`.

Crea una vista (tabla, tablero o roadmap) en un proyecto v2 de usuario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_VIEW_FOR_USER_PROJECT
label: "Crear vista en un proyecto"
description: "Crea una vista (tabla, tablero o roadmap) en un proyecto v2 de usuario."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Revisión
  - key: layout
    label: "Diseño"
    type: select
    default: TABLE_LAYOUT
    options:
      - "TABLE_LAYOUT"
      - "BOARD_LAYOUT"
      - "ROADMAP_LAYOUT"
  - key: filter
    label: "Filtro"
    placeholder: "is:open"
  - key: user_id
    label: "Id de la cuenta"
    type: number
    required: true
    default: 80690017
args:
  project_number: 12
  visible_fields: []
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
