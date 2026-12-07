---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_JIT_RUNNER_CONFIG"
nombre: "Crear un runner JIT de repositorio"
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
  - "Crear un runner JIT de repositorio"
---

# Crear un runner JIT de repositorio

Tool `GITHUB_CREATE_JIT_RUNNER_CONFIG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_JIT_RUNNER_CONFIG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Devuelve el token y la URL de registro de un runner efímero del repositorio; `labels` va en `args` y el token caduca en una hora.

Genera la configuración de un runner just-in-time para un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_JIT_RUNNER_CONFIG
label: Crear un runner JIT de repositorio
description: Genera la configuración de un runner just-in-time para un repositorio.
submit: Generar configuración
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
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
> El token permite registrar un runner que ejecutará código del repositorio; trátalo como credencial. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
