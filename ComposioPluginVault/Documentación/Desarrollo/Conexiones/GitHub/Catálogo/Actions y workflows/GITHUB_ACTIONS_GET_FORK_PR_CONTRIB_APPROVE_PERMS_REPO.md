---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_GET_FORK_PR_CONTRIB_APPROVE_PERMS_REPO"
nombre: "Get fork PR contributor approval permissions for a repository"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Aprobación de PRs de forks"
---

# Aprobación de PRs de forks (repositorio)

Tool `GITHUB_ACTIONS_GET_FORK_PR_CONTRIB_APPROVE_PERMS_REPO` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_GET_FORK_PR_CONTRIB_APPROVE_PERMS_REPO`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value` con el dato principal
- **Limitaciones**: Devuelve `first_time_contributors` en el repositorio de ejemplo: solo los contribuyentes nuevos necesitan aprobación.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_ACTIONS_GET_FORK_PR_CONTRIB_APPROVE_PERMS_REPO
path: approval_policy
label: Política de aprobación
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
