---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_MILESTONE"
nombre: "Crear milestone"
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
  - "Crear milestone"
---
# Crear milestone

Tool `GITHUB_CREATE_A_MILESTONE` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_MILESTONE`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `due_on` espera ISO 8601; el estado por defecto es `open`.

Crea un milestone en el repositorio con título, estado y fecha límite.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_MILESTONE
label: "Crear milestone"
description: "Crea un milestone en el repositorio con título, estado y fecha límite."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Título"
    required: true
    default: v0.7.0
  - key: description
    label: "Descripción"
    type: textarea
  - key: due_on
    label: "Fecha límite"
    type: date
  - key: state
    label: "Estado"
    type: select
    default: open
    options:
      - "open"
      - "closed"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
