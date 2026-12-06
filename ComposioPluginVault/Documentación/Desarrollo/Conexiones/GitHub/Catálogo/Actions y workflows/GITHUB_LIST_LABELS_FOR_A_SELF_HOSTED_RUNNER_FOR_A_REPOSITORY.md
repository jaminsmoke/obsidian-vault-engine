---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_LABELS_FOR_A_SELF_HOSTED_RUNNER_FOR_A_REPOSITORY"
nombre: "List labels for a self-hosted runner for a repository"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - value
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
  - "Etiquetas de un runner"
---

# Etiquetas de un runner del repositorio

Tool `GITHUB_LIST_LABELS_FOR_A_SELF_HOSTED_RUNNER_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_LABELS_FOR_A_SELF_HOSTED_RUNNER_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `list`, `value`, `table`, `button`, `actions`, `form`
- **Recomendado**: `list` con un elemento por recurso
- **Limitaciones**: El repositorio no tiene runners propios y la lista vuelve vacía con `total_count: 0`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_LIST_LABELS_FOR_A_SELF_HOSTED_RUNNER_FOR_A_REPOSITORY
path: labels
label: Etiquetas
item: "{{name}}"
subtitle: "{{type}}"
limit: 10
empty: Sin etiquetas.
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  runner_id: "1"
```
