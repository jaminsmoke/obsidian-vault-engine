---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_AN_ORGANIZATION_PROJECT"
nombre: "Crear proyecto de organización"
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
  - "Crear proyecto de organización"
---
# Crear proyecto de organización

Tool `GITHUB_CREATE_AN_ORGANIZATION_PROJECT` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_AN_ORGANIZATION_PROJECT`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Projects clásicos retirados; además requiere administración de la organización.

Crea un proyecto clásico en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_AN_ORGANIZATION_PROJECT
label: "Crear proyecto de organización"
description: "Crea un proyecto clásico en la organización."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Tablero
  - key: body
    label: "Descripción"
    type: textarea
args:
  org: "SiberIA-Solutions"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
