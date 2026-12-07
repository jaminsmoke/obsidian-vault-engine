---
tags:
  - composio
  - github-tool
slug: "GITHUB_DISABLE_REPOSITORY_ACTIONS_IN_ORG"
nombre: "Desactivar Actions en un repositorio de la organización"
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
  - "Desactivar Actions en un repositorio de la organización"
---

# Desactivar Actions en un repositorio de la organización

Tool `GITHUB_DISABLE_REPOSITORY_ACTIONS_IN_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DISABLE_REPOSITORY_ACTIONS_IN_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `repository_id` es el id numérico del repositorio; los workflows dejan de ejecutarse pero no se borran.

Desactiva GitHub Actions en un repositorio concreto de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DISABLE_REPOSITORY_ACTIONS_IN_ORG
label: Desactivar Actions en un repositorio de la organización
description: Desactiva GitHub Actions en un repositorio concreto de la organización.
submit: Desactivar Actions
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
> Los workflows de ese repositorio dejan de ejecutarse, también los de CI. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
