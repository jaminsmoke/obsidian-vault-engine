---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_FORK_PR_CONTRIB_APPROVE_PERMS_ORG"
nombre: "Aprobación de workflows de forks"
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
  - "Aprobación de workflows de forks"
---

# Aprobación de workflows de forks

Tool `GITHUB_ACTIONS_SET_FORK_PR_CONTRIB_APPROVE_PERMS_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_FORK_PR_CONTRIB_APPROVE_PERMS_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `all_external_contributors` exige aprobación a cualquier colaborador externo; las otras dos solo a quienes contribuyen por primera vez.

Define qué colaboradores necesitan aprobación para ejecutar workflows de fork.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_FORK_PR_CONTRIB_APPROVE_PERMS_ORG
label: Aprobación de workflows de forks
description: Define qué colaboradores necesitan aprobación para ejecutar workflows de fork.
submit: Guardar política
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: approval_policy
    label: "Política"
    type: select
    options:
      - "first_time_contributors_new_to_github"
      - "first_time_contributors"
      - "all_external_contributors"
    required: true
    default: "first_time_contributors"
```

> [!warning] Escritura
> Cambia cuántos PRs externos quedan esperando aprobación antes de ejecutar CI. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
