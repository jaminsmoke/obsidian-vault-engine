---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG"
nombre: "Dar acceso a un repositorio"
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
  - "Dar acceso a un repositorio"
---

# Dar acceso a un repositorio

Tool `GITHUB_ADD_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. Solo tiene efecto con un grupo de visibilidad `selected`; `repository_id` es el id numérico del repositorio.

Permite que un repositorio use un grupo de runners.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG
label: Dar acceso a un repositorio
description: Permite que un repositorio use un grupo de runners.
submit: Añadir repositorio
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: runner_group_id
    label: "ID del grupo"
    required: true
    default: "1"
  - key: repository_id
    label: "ID del repositorio"
    required: true
    default: "123456789"
```

> [!warning] Escritura
> Ese repositorio podrá ejecutar jobs en los runners del grupo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
