---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_GET_REPO_ACTIONS_POLICIES"
nombre: "List repository Actions policies"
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
  - "Políticas de Actions (repositorio)"
---

# Políticas de Actions del repositorio

Tool `GITHUB_ACTIONS_GET_REPO_ACTIONS_POLICIES` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_GET_REPO_ACTIONS_POLICIES`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas del recurso
- **Limitaciones**: En un repositorio sin políticas la lista llega vacía con `total_count: 0`; por eso el ejemplo se ve como `empty`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_ACTIONS_GET_REPO_ACTIONS_POLICIES
path: policies
label: Políticas de Actions
limit: 10
empty: Sin políticas de Actions.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Estado
    path: state
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
