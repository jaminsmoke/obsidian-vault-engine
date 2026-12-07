---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_GITHUB_ACTIONS_PERMISSIONS_FOR_AN_ORGANIZATION"
nombre: "Permisos de Actions de la organización"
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
  - "Permisos de Actions de la organización"
---

# Permisos de Actions de la organización

Tool `GITHUB_SET_GITHUB_ACTIONS_PERMISSIONS_FOR_AN_ORGANIZATION` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_GITHUB_ACTIONS_PERMISSIONS_FOR_AN_ORGANIZATION`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `enabled_repositories` decide dónde se permiten Actions (`all`, `none`, `selected`) y `allowed_actions` qué acciones se aceptan; `sha_pinning_required` exige fijar por SHA.

Define en qué repositorios y con qué acciones funciona Actions en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_GITHUB_ACTIONS_PERMISSIONS_FOR_AN_ORGANIZATION
label: Permisos de Actions de la organización
description: Define en qué repositorios y con qué acciones funciona Actions en la organización.
submit: Guardar permisos
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: enabled_repositories
    label: "Repositorios con Actions"
    type: select
    options:
      - all
      - none
      - selected
    required: true
    default: "all"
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
> `none` desactiva Actions en toda la organización y deja los workflows sin ejecutarse. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
