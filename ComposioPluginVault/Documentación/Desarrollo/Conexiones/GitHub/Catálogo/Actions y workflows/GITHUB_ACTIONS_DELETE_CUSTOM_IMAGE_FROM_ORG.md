---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_DELETE_CUSTOM_IMAGE_FROM_ORG"
nombre: "Borrar una imagen personalizada"
familia: "Actions y workflows"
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
  - "Borrar una imagen personalizada"
---

# Borrar una imagen personalizada

Tool `GITHUB_ACTIONS_DELETE_CUSTOM_IMAGE_FROM_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_DELETE_CUSTOM_IMAGE_FROM_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. Borra la definición de imagen y sus versiones; los runners que la usan dejan de poder crearse.

Elimina una imagen personalizada de runners de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_DELETE_CUSTOM_IMAGE_FROM_ORG
label: Borrar una imagen personalizada
description: Elimina una imagen personalizada de runners de la organización.
submit: Borrar imagen
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: image_definition_id
    label: "ID de la definición"
    required: true
    default: "1"
```

> [!danger] Escritura destructiva
> Se pierden la definición y todas sus versiones. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
