---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_A_REPOSITORY"
nombre: "Permisos por defecto del token en un repositorio"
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
  - "Permisos por defecto del token en un repositorio"
---

# Permisos por defecto del token en un repositorio

Tool `GITHUB_SET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_A_REPOSITORY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo aplica a workflows nuevos o sin `permissions` explícito; los que ya lo declaran no cambian.

Define los permisos por defecto del token en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_A_REPOSITORY
label: Permisos por defecto del token en un repositorio
description: Define los permisos por defecto del token en un repositorio.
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
  - key: default_workflow_permissions
    label: "Permisos del token"
    type: select
    options:
      - read
      - write
    default: "read"
  - key: can_approve_pull_request_reviews
    label: "Permitir aprobar PRs"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Con `write` cualquier workflow puede modificar el repositorio con el token. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
