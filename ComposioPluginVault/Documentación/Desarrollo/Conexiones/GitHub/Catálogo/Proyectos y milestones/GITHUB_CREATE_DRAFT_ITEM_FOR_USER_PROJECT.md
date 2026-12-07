---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_DRAFT_ITEM_FOR_USER_PROJECT"
nombre: "Crear borrador en un proyecto"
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
  - "Crear borrador en un proyecto"
---
# Crear borrador en un proyecto

Tool `GITHUB_CREATE_DRAFT_ITEM_FOR_USER_PROJECT` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_DRAFT_ITEM_FOR_USER_PROJECT`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El borrador no pertenece a ningún repositorio; se convierte en issue después desde la interfaz.

Añade un draft issue a un proyecto v2 de usuario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_DRAFT_ITEM_FOR_USER_PROJECT
label: "Crear borrador en un proyecto"
description: "Añade un draft issue a un proyecto v2 de usuario."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Título"
    required: true
    default: Idea pendiente
  - key: body
    label: "Cuerpo"
    type: textarea
args:
  username: "jaminsmoke"
  project_number: 12
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
