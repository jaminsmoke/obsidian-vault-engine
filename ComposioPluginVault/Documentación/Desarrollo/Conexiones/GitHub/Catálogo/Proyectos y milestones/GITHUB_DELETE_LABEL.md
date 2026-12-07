---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_LABEL"
nombre: "Borrar etiqueta"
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
  - "Borrar etiqueta"
---
# Borrar etiqueta

Tool `GITHUB_DELETE_LABEL` · escritura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_LABEL`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. La etiqueta desaparece de todos los issues; no hay confirmación adicional aparte del formulario.

Elimina una etiqueta del repositorio y la quita de los issues que la usaban.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_LABEL
label: "Borrar etiqueta"
description: "Elimina una etiqueta del repositorio y la quita de los issues que la usaban."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Etiqueta"
    required: true
    default: triage
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra la etiqueta del repositorio y de todos sus issues.
