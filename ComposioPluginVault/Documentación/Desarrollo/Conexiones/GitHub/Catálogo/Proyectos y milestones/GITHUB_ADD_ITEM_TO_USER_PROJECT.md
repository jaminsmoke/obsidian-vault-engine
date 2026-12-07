---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_ITEM_TO_USER_PROJECT"
nombre: "Añadir item a un proyecto"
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
  - "Añadir item a un proyecto"
---
# Añadir item a un proyecto

Tool `GITHUB_ADD_ITEM_TO_USER_PROJECT` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_ITEM_TO_USER_PROJECT`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `type` elige entre `Issue` y `PullRequest`; hacen falta `owner`/`repo` y `number` del contenido.

Añade un issue o pull request a un proyecto v2 de usuario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_ITEM_TO_USER_PROJECT
label: "Añadir item a un proyecto"
description: "Añade un issue o pull request a un proyecto v2 de usuario."
submit: Ejecutar
result: notice
fields:
  - key: number
    label: "Número del issue o PR"
    type: number
    required: true
    default: 1
  - key: type
    label: "Tipo"
    type: select
    default: Issue
    options:
      - "Issue"
      - "PullRequest"
args:
  username: "jaminsmoke"
  project_number: 12
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
