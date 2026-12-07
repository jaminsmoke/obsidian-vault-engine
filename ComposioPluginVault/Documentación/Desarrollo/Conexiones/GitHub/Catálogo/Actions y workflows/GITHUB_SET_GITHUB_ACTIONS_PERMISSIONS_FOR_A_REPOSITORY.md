---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_GITHUB_ACTIONS_PERMISSIONS_FOR_A_REPOSITORY"
nombre: "Permisos de Actions de un repositorio"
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
  - "Permisos de Actions de un repositorio"
---

# Permisos de Actions de un repositorio

Tool `GITHUB_SET_GITHUB_ACTIONS_PERMISSIONS_FOR_A_REPOSITORY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_GITHUB_ACTIONS_PERMISSIONS_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `enabled` apaga o enciende Actions en el repositorio; `allowed_actions` y `sha_pinning_required` refinan qué se permite.

Activa o limita Actions en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_GITHUB_ACTIONS_PERMISSIONS_FOR_A_REPOSITORY
label: Permisos de Actions de un repositorio
description: Activa o limita Actions en un repositorio.
submit: Guardar permisos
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
  - key: enabled
    label: "Actions activadas"
    type: checkbox
    required: true
    default: "true"
  - key: allowed_actions
    label: "Acciones permitidas"
    type: select
    options:
      - all
      - local_only
      - selected
    default: "all"
  - key: sha_pinning_required
    label: "Exigir SHA"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Desactivar Actions detiene los workflows del repositorio, incluidos los de CI. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
