---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_AN_ORGANIZATION"
nombre: "Permisos por defecto del token en la organización"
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
  - "Permisos por defecto del token en la organización"
---

# Permisos por defecto del token en la organización

Tool `GITHUB_SET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_AN_ORGANIZATION` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_AN_ORGANIZATION`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `read` deja el `GITHUB_TOKEN` en solo lectura para todos los workflows; `can_approve_pull_request_reviews` permite que un workflow apruebe PRs.

Define los permisos por defecto del token de los workflows de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_AN_ORGANIZATION
label: Permisos por defecto del token en la organización
description: Define los permisos por defecto del token de los workflows de la organización.
submit: Guardar permisos
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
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
> Cambia los permisos de todos los workflows de la organización; `write` amplía lo que puede hacer el token. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
