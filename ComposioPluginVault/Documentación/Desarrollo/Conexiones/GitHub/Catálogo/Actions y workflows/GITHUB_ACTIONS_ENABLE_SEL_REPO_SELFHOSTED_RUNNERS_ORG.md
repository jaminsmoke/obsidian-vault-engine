---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_ENABLE_SEL_REPO_SELFHOSTED_RUNNERS_ORG"
nombre: "Permitir runners propios en un repositorio"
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
  - "Permitir runners propios en un repositorio"
---

# Permitir runners propios en un repositorio

Tool `GITHUB_ACTIONS_ENABLE_SEL_REPO_SELFHOSTED_RUNNERS_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_ENABLE_SEL_REPO_SELFHOSTED_RUNNERS_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `repository_id` va como texto; solo tiene efecto con la política en `selected`. Es idempotente.

Da a un repositorio acceso a los runners autohospedados de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_ENABLE_SEL_REPO_SELFHOSTED_RUNNERS_ORG
label: Permitir runners propios en un repositorio
description: Da a un repositorio acceso a los runners autohospedados de la organización.
submit: Permitir
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: repository_id
    label: "ID del repositorio"
    required: true
    default: "123456789"
```

> [!warning] Escritura
> Ese repositorio podrá ejecutar código en máquinas de la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
