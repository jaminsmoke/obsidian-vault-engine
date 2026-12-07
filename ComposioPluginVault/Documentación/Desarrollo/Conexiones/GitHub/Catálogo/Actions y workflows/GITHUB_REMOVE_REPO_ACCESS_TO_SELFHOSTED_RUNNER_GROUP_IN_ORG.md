---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG"
nombre: "Quitar acceso a un repositorio"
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
  - "Quitar acceso a un repositorio"
---

# Quitar acceso a un repositorio

Tool `GITHUB_REMOVE_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. El repositorio deja de ver el grupo; los jobs con ese `runs-on` se quedan esperando un runner.

Retira el acceso de un repositorio a un grupo de runners.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG
label: Quitar acceso a un repositorio
description: Retira el acceso de un repositorio a un grupo de runners.
submit: Quitar repositorio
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

> [!danger] Escritura destructiva
> Los workflows de ese repositorio que usan el grupo dejan de tener dónde ejecutarse. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
