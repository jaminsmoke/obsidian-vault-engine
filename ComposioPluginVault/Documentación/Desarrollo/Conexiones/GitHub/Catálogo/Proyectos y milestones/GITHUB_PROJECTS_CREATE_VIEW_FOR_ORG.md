---
tags:
  - composio
  - github-tool
slug: "GITHUB_PROJECTS_CREATE_VIEW_FOR_ORG"
nombre: "Crear vista en proyecto de organización"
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
  - "Crear vista en proyecto de organización"
---
# Crear vista en proyecto de organización

Tool `GITHUB_PROJECTS_CREATE_VIEW_FOR_ORG` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PROJECTS_CREATE_VIEW_FOR_ORG`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `sort_by`, `group_by` y `vertical_group_by` esperan ids de campo; van en `args`.

Crea una vista en un proyecto v2 de organización, con filtro y agrupación.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PROJECTS_CREATE_VIEW_FOR_ORG
label: "Crear vista en proyecto de organización"
description: "Crea una vista en un proyecto v2 de organización, con filtro y agrupación."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Semana
  - key: layout
    label: "Diseño"
    type: select
    default: BOARD_LAYOUT
    options:
      - "TABLE_LAYOUT"
      - "BOARD_LAYOUT"
      - "ROADMAP_LAYOUT"
  - key: filter
    label: "Filtro"
    placeholder: "is:open"
args:
  org: "SiberIA-Solutions"
  project_number: 1
  visible_fields: []
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
