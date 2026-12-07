---
tags:
  - composio
  - github-tool
slug: "GITHUB_PROJECTS_ADD_FIELD_FOR_ORG"
nombre: "Añadir campo a un proyecto de organización"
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
  - "Añadir campo a un proyecto de organización"
---
# Añadir campo a un proyecto de organización

Tool `GITHUB_PROJECTS_ADD_FIELD_FOR_ORG` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PROJECTS_ADD_FIELD_FOR_ORG`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `single_select_options` e `iteration_configuration` van en `args`; `title` no se puede crear.

Crea un campo nuevo en un proyecto v2 de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PROJECTS_ADD_FIELD_FOR_ORG
label: "Añadir campo a un proyecto de organización"
description: "Crea un campo nuevo en un proyecto v2 de organización."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Impacto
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
  org: "SiberIA-Solutions"
  project_number: 1
  single_select_options: []
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
