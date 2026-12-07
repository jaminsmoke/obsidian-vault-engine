---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_PROJECT"
nombre: "Actualizar proyecto"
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
  - "Actualizar proyecto"
---
# Actualizar proyecto

Tool `GITHUB_UPDATE_A_PROJECT` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_PROJECT`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Funciona con proyectos v2 por número (usuario u organización). Ojo: `public` cambia la visibilidad del proyecto completo.

Cambia título, descripción, visibilidad o estado de un proyecto v2.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_PROJECT
label: "Actualizar proyecto"
description: "Cambia título, descripción, visibilidad o estado de un proyecto v2."
submit: Ejecutar
result: notice
fields:
  - key: project_number
    label: "Número de proyecto"
    type: number
    required: true
    default: 12
  - key: title
    label: "Título"
  - key: short_description
    label: "Descripción corta"
  - key: closed
    label: "Cerrado"
    type: checkbox
    default: false
  - key: public
    label: "Público"
    type: checkbox
    default: false
args:
  username: "jaminsmoke"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
