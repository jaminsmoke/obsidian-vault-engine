---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_FORK_PR_CONTRIB_APPROVE_PERMS_REPO"
nombre: "Aprobación de forks en un repositorio"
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
  - "Aprobación de forks en un repositorio"
---

# Aprobación de forks en un repositorio

Tool `GITHUB_ACTIONS_SET_FORK_PR_CONTRIB_APPROVE_PERMS_REPO` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_FORK_PR_CONTRIB_APPROVE_PERMS_REPO`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Afecta solo a este repositorio; la política de la organización sigue siendo el marco general.

Define la aprobación de workflows de fork en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_FORK_PR_CONTRIB_APPROVE_PERMS_REPO
label: Aprobación de forks en un repositorio
description: Define la aprobación de workflows de fork en un repositorio.
submit: Guardar política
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
> Con `all_external_contributors` cada PR externo necesita revisión antes de ejecutar CI. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
