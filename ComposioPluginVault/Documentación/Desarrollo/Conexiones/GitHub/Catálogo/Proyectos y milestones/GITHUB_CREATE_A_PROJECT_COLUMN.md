---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_PROJECT_COLUMN"
nombre: "Crear columna de proyecto"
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
  - "Crear columna de proyecto"
---
# Crear columna de proyecto

Tool `GITHUB_CREATE_A_PROJECT_COLUMN` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_PROJECT_COLUMN`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Projects clásicos retirados: la API responde 404.

Crea una columna en un proyecto clásico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_PROJECT_COLUMN
label: "Crear columna de proyecto"
description: "Crea una columna en un proyecto clásico."
submit: Ejecutar
result: notice
fields:
  - key: project_id
    label: "Id del proyecto"
    type: number
    required: true
    default: 12
  - key: name
    label: "Nombre"
    required: true
    default: En revisión
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
