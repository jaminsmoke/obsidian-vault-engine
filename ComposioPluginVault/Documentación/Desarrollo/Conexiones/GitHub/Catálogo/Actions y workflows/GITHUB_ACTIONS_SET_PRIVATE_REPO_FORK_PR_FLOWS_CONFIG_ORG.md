---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_ORG"
nombre: "Workflows de forks en repos privados"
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
  - "Workflows de forks en repos privados"
---

# Workflows de forks en repos privados

Tool `GITHUB_ACTIONS_SET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `run_workflows_from_fork_pull_requests` es obligatorio. Los otros tres booleanos deciden si se envían secretos y tokens de escritura, y si se pide aprobación.

Configura cómo se ejecutan workflows de PRs desde forks en repos privados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_ORG
label: Workflows de forks en repos privados
description: Configura cómo se ejecutan workflows de PRs desde forks en repos privados.
submit: Guardar configuración
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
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
> Activar el envío de secretos o de tokens de escritura a workflows de forks entrega credenciales a código de fuera de la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
