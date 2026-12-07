---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_PROJECT_CARD"
nombre: "Crear tarjeta de proyecto"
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
  - "Crear tarjeta de proyecto"
---
# Crear tarjeta de proyecto

Tool `GITHUB_CREATE_A_PROJECT_CARD` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_PROJECT_CARD`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Projects clásicos retirados: las tarjetas y columnas ya no existen.

Crea una tarjeta en una columna de un proyecto clásico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_PROJECT_CARD
label: "Crear tarjeta de proyecto"
description: "Crea una tarjeta en una columna de un proyecto clásico."
submit: Ejecutar
result: notice
fields:
  - key: column_id
    label: "Id de la columna"
    type: number
    required: true
    default: 1
  - key: note
    label: "Nota"
    type: textarea
    placeholder: "Contenido de la tarjeta"
  - key: content_id
    label: "Id del contenido"
    type: number
  - key: content_type
    label: "Tipo de contenido"
    type: select
    default: Issue
    options:
      - "Issue"
      - "PullRequest"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
