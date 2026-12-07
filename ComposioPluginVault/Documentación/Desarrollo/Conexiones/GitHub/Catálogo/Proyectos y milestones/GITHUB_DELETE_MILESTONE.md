---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_MILESTONE"
nombre: "Borrar milestone"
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
  - "Borrar milestone"
---
# Borrar milestone

Tool `GITHUB_DELETE_MILESTONE` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_MILESTONE`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Los issues del milestone no se borran: se quedan sin milestone.

Elimina un milestone del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_MILESTONE
label: "Borrar milestone"
description: "Elimina un milestone del repositorio."
submit: Ejecutar
result: notice
fields:
  - key: milestone_number
    label: "Número de milestone"
    type: number
    required: true
    default: 1
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra el milestone y desvincula sus issues.
