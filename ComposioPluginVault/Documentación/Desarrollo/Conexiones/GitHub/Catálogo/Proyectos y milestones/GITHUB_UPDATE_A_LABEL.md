---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_LABEL"
nombre: "Actualizar etiqueta"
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
  - "Actualizar etiqueta"
---
# Actualizar etiqueta

Tool `GITHUB_UPDATE_A_LABEL` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_LABEL`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `new_name` renombra la etiqueta en todos los issues; el color va sin `#`.

Cambia nombre, color, descripción o archiva una etiqueta del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_LABEL
label: "Actualizar etiqueta"
description: "Cambia nombre, color, descripción o archiva una etiqueta del repositorio."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Etiqueta actual"
    required: true
    default: triage
  - key: new_name
    label: "Nuevo nombre"
  - key: color
    label: "Color"
    placeholder: "0e8a16"
  - key: description
    label: "Descripción"
  - key: archived
    label: "Archivar"
    type: checkbox
    default: false
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
