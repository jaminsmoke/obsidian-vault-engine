---
tags:
  - composio
  - github-tool
slug: "GITHUB_PROJECTS_ADD_ITEM_FOR_ORG"
nombre: "Añadir item a un proyecto de organización"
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
  - "Añadir item a un proyecto de organización"
---
# Añadir item a un proyecto de organización

Tool `GITHUB_PROJECTS_ADD_ITEM_FOR_ORG` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PROJECTS_ADD_ITEM_FOR_ORG`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita `owner`/`repo` y `number` del contenido; `type` es `Issue` o `PullRequest`.

Añade un issue o pull request a un proyecto v2 de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PROJECTS_ADD_ITEM_FOR_ORG
label: "Añadir item a un proyecto de organización"
description: "Añade un issue o pull request a un proyecto v2 de organización."
submit: Ejecutar
result: notice
fields:
  - key: number
    label: "Número del issue o PR"
    type: number
    required: true
    default: 570
  - key: type
    label: "Tipo"
    type: select
    default: Issue
    options:
      - "Issue"
      - "PullRequest"
args:
  org: "SiberIA-Solutions"
  project_number: 1
  owner: "SiberIA-Solutions"
  repo: "AytoTalarrubias"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
