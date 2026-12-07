---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_CREATE_HOSTED_RUNNER_FOR_ORG"
nombre: "Crear un runner alojado"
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
  - "Crear un runner alojado"
---

# Crear un runner alojado

Tool `GITHUB_ACTIONS_CREATE_HOSTED_RUNNER_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_CREATE_HOSTED_RUNNER_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `image` es un objeto y va en `args`; `size` debe existir en la organización y `maximum_runners` limita cuántos se levantan a la vez.

Crea un runner alojado por GitHub en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_CREATE_HOSTED_RUNNER_FOR_ORG
label: Crear un runner alojado
description: Crea un runner alojado por GitHub en la organización.
submit: Crear runner
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: name
    label: "Nombre"
    required: true
    default: "runner-alojado-1"
  - key: size
    label: "Tamaño"
    required: true
    default: "4-core"
  - key: runner_group_id
    label: "ID del grupo"
    type: number
    required: true
    default: "1"
  - key: maximum_runners
    label: "Máximo de runners"
    type: number
    default: "2"
  - key: enable_static_ip
    label: "IP fija"
    type: checkbox
    default: "false"
args:
  image:
    id: ubuntu-latest
```

> [!warning] Escritura
> Cada runner levantado se factura por minuto de cómputo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
