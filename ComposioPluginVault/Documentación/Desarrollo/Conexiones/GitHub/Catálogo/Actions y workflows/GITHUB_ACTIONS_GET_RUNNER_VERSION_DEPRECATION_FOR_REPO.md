---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_GET_RUNNER_VERSION_DEPRECATION_FOR_REPO"
nombre: "Get runner version end-of-life schedule for a repository"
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
  - "Deprecación de runner"
---

# Deprecación de versión de runner (repositorio)

Tool `GITHUB_ACTIONS_GET_RUNNER_VERSION_DEPRECATION_FOR_REPO` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_GET_RUNNER_VERSION_DEPRECATION_FOR_REPO`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: La versión 2.320.0 ya no se ejecuta desde 2025-01-15 pero puede registrarse hasta 2026-09-29.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_ACTIONS_GET_RUNNER_VERSION_DEPRECATION_FOR_REPO
label: Deprecación de runner
refresh: manual
props:
  - path: runner_version
    label: Versión
  - path: registration_deprecates_at
    label: Deja de registrarse
    format: date
  - path: runtime_deprecates_at
    label: Deja de ejecutarse
    format: date
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  version: "2.320.0"
```
