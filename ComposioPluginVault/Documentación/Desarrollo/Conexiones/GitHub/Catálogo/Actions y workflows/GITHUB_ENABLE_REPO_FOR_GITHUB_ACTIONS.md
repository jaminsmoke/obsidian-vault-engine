---
tags:
  - composio
  - github-tool
slug: "GITHUB_ENABLE_REPO_FOR_GITHUB_ACTIONS"
nombre: "Activar Actions en un repositorio de la organización"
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
  - "Activar Actions en un repositorio de la organización"
---

# Activar Actions en un repositorio de la organización

Tool `GITHUB_ENABLE_REPO_FOR_GITHUB_ACTIONS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ENABLE_REPO_FOR_GITHUB_ACTIONS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. Reactiva Actions solo en ese repositorio; `repository_id` es el id numérico. Requiere que la política de la organización permita repositorios seleccionados.

Activa GitHub Actions en un repositorio de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ENABLE_REPO_FOR_GITHUB_ACTIONS
label: Activar Actions en un repositorio de la organización
description: Activa GitHub Actions en un repositorio de la organización.
submit: Activar Actions
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: repository_id
    label: "ID del repositorio"
    type: number
    required: true
    default: "123456789"
```

> [!warning] Escritura
> Ese repositorio podrá volver a ejecutar workflows y consumir minutos. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
