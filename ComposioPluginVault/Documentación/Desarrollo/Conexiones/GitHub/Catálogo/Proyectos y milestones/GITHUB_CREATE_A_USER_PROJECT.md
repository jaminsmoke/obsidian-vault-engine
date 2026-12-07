---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_USER_PROJECT"
nombre: "Crear proyecto de usuario"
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
  - "Crear proyecto de usuario"
---
# Crear proyecto de usuario

Tool `GITHUB_CREATE_A_USER_PROJECT` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_USER_PROJECT`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Projects clásicos retirados: para proyectos v2 no hay tool de creación de proyecto en esta familia.

Crea un proyecto clásico en la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_USER_PROJECT
label: "Crear proyecto de usuario"
description: "Crea un proyecto clásico en la cuenta."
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
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
