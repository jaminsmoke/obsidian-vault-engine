---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG"
nombre: "Definir los repositorios de un grupo"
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
  - "Definir los repositorios de un grupo"
---

# Definir los repositorios de un grupo

Tool `GITHUB_SET_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. **Reemplaza** la lista: `selected_repository_ids` son ids numéricos y van en `args`.

Establece qué repositorios pueden usar un grupo de runners.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_REPO_ACCESS_TO_SELFHOSTED_RUNNER_GROUP_IN_ORG
label: Definir los repositorios de un grupo
description: Establece qué repositorios pueden usar un grupo de runners.
submit: Guardar repositorios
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
args:
  selected_repository_ids:
    - 123456789
```

> [!warning] Escritura
> Sustituye el alcance anterior: los repositorios omitidos pierden el acceso. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
