---
tags:
  - composio
  - github-tool
slug: "GITHUB_CONFIGURE_JIT_RUNNER_FOR_ORG"
nombre: "Crear un runner JIT de organización"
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
  - "Crear un runner JIT de organización"
---

# Crear un runner JIT de organización

Tool `GITHUB_CONFIGURE_JIT_RUNNER_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CONFIGURE_JIT_RUNNER_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. Devuelve un token de un solo uso para arrancar el runner fuera de GitHub; `labels` es una lista y va en `args`. El token caduca en una hora.

Genera la configuración de un runner just-in-time para la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CONFIGURE_JIT_RUNNER_FOR_ORG
label: Crear un runner JIT de organización
description: Genera la configuración de un runner just-in-time para la organización.
submit: Generar configuración
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: name
    label: "Nombre del runner"
    required: true
    default: "jit-linux-1"
  - key: runner_group_id
    label: "ID del grupo"
    type: number
    required: true
    default: "1"
  - key: work_folder
    label: "Carpeta de trabajo"
    default: "_work"
args:
  labels:
    - linux
    - x64
```

> [!warning] Escritura
> Registra un runner nuevo en la organización en cuanto se use el token; caduca pronto. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
