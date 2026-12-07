---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_FIELD_TO_USER_PROJECT"
nombre: "Añadir campo a un proyecto"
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
  - "Añadir campo a un proyecto"
---
# Añadir campo a un proyecto

Tool `GITHUB_ADD_FIELD_TO_USER_PROJECT` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_FIELD_TO_USER_PROJECT`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `data_type` no admite `title`: los campos del sistema (Title, Status) no se crean. `single_select_options` va en `args`.

Crea un campo nuevo en un proyecto v2 de usuario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_FIELD_TO_USER_PROJECT
label: "Añadir campo a un proyecto"
description: "Crea un campo nuevo en un proyecto v2 de usuario."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Prioridad
  - key: data_type
    label: "Tipo"
    type: select
    default: text
    options:
      - "text"
      - "number"
      - "date"
      - "single_select"
      - "iteration"
args:
  username: "jaminsmoke"
  project_number: 12
  single_select_options: []
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
