---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_GET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_REPO"
nombre: "Get private repo fork PR workflow settings for a repository"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Workflows desde PRs de forks privados"
---

# Workflows desde PRs de repos privados (repositorio)

Tool `GITHUB_ACTIONS_GET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_REPO` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_GET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_REPO`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Solo existe en repositorios privados: en uno público GitHub responde 422 `Fork PR workflow settings is not allowed for public repositories`. Los cuatro valores salen en `false` en `Freemings`.

> [!note] Respuesta verificada
> Solo existe en repositorios privados: en uno público GitHub responde 422 Fork PR workflow settings is not allowed for public repositories.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_ACTIONS_GET_PRIVATE_REPO_FORK_PR_FLOWS_CONFIG_REPO
label: Workflows desde forks privados
refresh: manual
props:
  - path: run_workflows_from_fork_pull_requests
    label: Ejecutar workflows
  - path: send_write_tokens_to_workflows
    label: Enviar tokens de escritura
  - path: send_secrets_and_variables
    label: Enviar secretos y variables
  - path: require_approval_for_fork_pr_workflows
    label: Exigir aprobación
args:
  owner: jaminsmoke
  repo: Freemings
```
