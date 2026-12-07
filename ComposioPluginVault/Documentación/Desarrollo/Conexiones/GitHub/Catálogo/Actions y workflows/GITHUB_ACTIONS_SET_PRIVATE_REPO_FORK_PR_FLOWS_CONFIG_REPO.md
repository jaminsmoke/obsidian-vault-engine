---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_REPO"
nombre: "Workflows de forks en un repositorio privado"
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
  - "Workflows de forks en un repositorio privado"
---

# Workflows de forks en un repositorio privado

Tool `GITHUB_ACTIONS_SET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_REPO` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_REPO`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo aplica a repositorios privados; los públicos siguen la política de forks habitual.

Configura los workflows de PRs desde forks en un repositorio privado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_REPO
label: Workflows de forks en un repositorio privado
description: Configura los workflows de PRs desde forks en un repositorio privado.
submit: Guardar configuración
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
  - key: run_workflows_from_fork_pull_requests
    label: "Ejecutar workflows de forks"
    type: checkbox
    required: true
    default: "false"
  - key: send_secrets_and_variables
    label: "Enviar secretos y variables"
    type: checkbox
    default: "false"
  - key: send_write_tokens_to_workflows
    label: "Enviar tokens de escritura"
    type: checkbox
    default: "false"
  - key: require_approval_for_fork_pr_workflows
    label: "Exigir aprobación"
    type: checkbox
    default: "true"
```

> [!danger] Escritura destructiva
> Con secretos o tokens de escritura activados, un PR desde un fork puede usarlos. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
