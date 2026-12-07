---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_PROJECT_COLLABORATOR"
nombre: "Añadir colaborador a un proyecto"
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
  - "Añadir colaborador a un proyecto"
---
# Añadir colaborador a un proyecto

Tool `GITHUB_ADD_PROJECT_COLLABORATOR` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_PROJECT_COLLABORATOR`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Projects clásicos retirados: el endpoint responde 404.

Da acceso a una persona en un proyecto clásico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_PROJECT_COLLABORATOR
label: "Añadir colaborador a un proyecto"
description: "Da acceso a una persona en un proyecto clásico."
submit: Ejecutar
result: notice
fields:
  - key: username
    label: "Cuenta"
    required: true
    default: jaminsmoke
  - key: project_id
    label: "Id del proyecto"
    type: number
    required: true
    default: 12
  - key: permission
    label: "Permiso"
    type: select
    default: read
    options:
      - "read"
      - "write"
      - "admin"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Concede acceso al proyecto a la cuenta indicada.
