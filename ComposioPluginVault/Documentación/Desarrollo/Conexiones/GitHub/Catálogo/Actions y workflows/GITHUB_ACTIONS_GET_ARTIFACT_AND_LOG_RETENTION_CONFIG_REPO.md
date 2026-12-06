---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_GET_ARTIFACT_AND_LOG_RETENTION_CONFIG_REPO"
nombre: "Get artifact and log retention settings for a repository"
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
  - "Retención de artefactos y logs"
---

# Retención de artefactos y logs del repositorio

Tool `GITHUB_ACTIONS_GET_ARTIFACT_AND_LOG_RETENTION_CONFIG_REPO` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_GET_ARTIFACT_AND_LOG_RETENTION_CONFIG_REPO`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Los dos valores coinciden cuando el repositorio usa el máximo de la cuenta (90 días).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_ACTIONS_GET_ARTIFACT_AND_LOG_RETENTION_CONFIG_REPO
label: Retención de artefactos y logs
refresh: manual
props:
  - path: days
    label: Días
  - path: maximum_allowed_days
    label: Máximo permitido
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
