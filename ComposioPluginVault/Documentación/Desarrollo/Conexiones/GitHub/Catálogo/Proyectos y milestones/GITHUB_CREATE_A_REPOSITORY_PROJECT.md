---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REPOSITORY_PROJECT"
nombre: "Crear proyecto de repositorio"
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
  - "Crear proyecto de repositorio"
---
# Crear proyecto de repositorio

Tool `GITHUB_CREATE_A_REPOSITORY_PROJECT` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REPOSITORY_PROJECT`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Los proyectos de repositorio eran clásicos y están retirados; la API responde 404.

Crea un proyecto clásico vinculado al repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_REPOSITORY_PROJECT
label: "Crear proyecto de repositorio"
description: "Crea un proyecto clásico vinculado al repositorio."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Roadmap
  - key: body
    label: "Descripción"
    type: textarea
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
