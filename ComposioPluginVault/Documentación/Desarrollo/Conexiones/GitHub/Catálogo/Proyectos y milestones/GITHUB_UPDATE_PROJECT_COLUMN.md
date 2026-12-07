---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_PROJECT_COLUMN"
nombre: "Actualizar columna de proyecto"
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
  - "Actualizar columna de proyecto"
---
# Actualizar columna de proyecto

Tool `GITHUB_UPDATE_PROJECT_COLUMN` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_PROJECT_COLUMN`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Projects clásicos retirados.

Renombra una columna de un proyecto clásico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_PROJECT_COLUMN
label: "Actualizar columna de proyecto"
description: "Renombra una columna de un proyecto clásico."
submit: Ejecutar
result: notice
fields:
  - key: column_id
    label: "Id de la columna"
    type: number
    required: true
    default: 1
  - key: name
    label: "Nombre"
    required: true
    default: En revisión
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
