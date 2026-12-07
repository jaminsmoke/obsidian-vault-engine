---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_DELETE_HOSTED_RUNNER_FOR_ORG"
nombre: "Borrar un runner alojado"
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
  - "Borrar un runner alojado"
---

# Borrar un runner alojado

Tool `GITHUB_ACTIONS_DELETE_HOSTED_RUNNER_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_DELETE_HOSTED_RUNNER_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. Es idempotente; los jobs que estén corriendo en sus instancias no se cancelan solos.

Elimina un runner alojado de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_DELETE_HOSTED_RUNNER_FOR_ORG
label: Borrar un runner alojado
description: Elimina un runner alojado de la organización.
submit: Borrar runner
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
```

> [!danger] Escritura destructiva
> La configuración del runner desaparece y hay que recrearla para volver a usarlo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
