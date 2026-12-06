---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SELF_HOSTED_RUNNERS_FOR_A_REPOSITORY"
nombre: "List self hosted runners for a repository"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - value
  - list
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Runners self-hosted"
---

# Runners self-hosted del repositorio

Tool `GITHUB_LIST_SELF_HOSTED_RUNNERS_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_SELF_HOSTED_RUNNERS_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas del recurso
- **Limitaciones**: El repositorio no tiene runners propios (`total_count: 0`); `name` filtra por nombre exacto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_SELF_HOSTED_RUNNERS_FOR_A_REPOSITORY
path: runners
label: Runners
limit: 10
empty: Sin runners self-hosted.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Estado
    path: status
  - label: Ocupado
    path: busy
  - label: Sistema
    path: os
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
