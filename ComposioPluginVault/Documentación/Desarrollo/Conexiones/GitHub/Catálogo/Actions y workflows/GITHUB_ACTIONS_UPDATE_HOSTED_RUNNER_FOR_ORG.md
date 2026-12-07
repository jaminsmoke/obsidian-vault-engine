---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_UPDATE_HOSTED_RUNNER_FOR_ORG"
nombre: "Editar un runner alojado"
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
  - "Editar un runner alojado"
---

# Editar un runner alojado

Tool `GITHUB_ACTIONS_UPDATE_HOSTED_RUNNER_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_UPDATE_HOSTED_RUNNER_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. Solo cambia lo que envíes; `image_source` distingue imagen de GitHub, de partner o propia. Aumentar `maximum_runners` sube el gasto posible.

Cambia el tamaño, la imagen o el límite de un runner alojado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_UPDATE_HOSTED_RUNNER_FOR_ORG
label: Editar un runner alojado
description: Cambia el tamaño, la imagen o el límite de un runner alojado.
submit: Guardar runner
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: hosted_runner_id
    label: "ID del runner alojado"
    required: true
    default: "1"
  - key: name
    label: "Nombre"
  - key: size
    label: "Tamaño"
    default: "4-core"
  - key: maximum_runners
    label: "Máximo de runners"
    type: number
    default: "2"
```

> [!warning] Escritura
> Cambiar tamaño o límite altera el coste por minuto. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
