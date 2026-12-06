---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_LIST_CONCURRENCY_GROUPS_FOR_WORKFLOW_RUN"
nombre: "List concurrency groups for a workflow run"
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
  - "Concurrencia de una ejecución"
---

# Grupos de concurrencia de una ejecución

Tool `GITHUB_ACTIONS_LIST_CONCURRENCY_GROUPS_FOR_WORKFLOW_RUN` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_LIST_CONCURRENCY_GROUPS_FOR_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `list`, `value`, `table`, `button`, `actions`, `form`
- **Recomendado**: `list` con un elemento por recurso
- **Limitaciones**: La ejecución de ejemplo ya terminó, así que la lista vuelve vacía con `total_count: 0`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_ACTIONS_LIST_CONCURRENCY_GROUPS_FOR_WORKFLOW_RUN
path: concurrency_groups
label: Grupos de concurrencia
item: "{{group_name}}"
subtitle: "{{total}} en cola"
limit: 10
empty: Sin grupos de concurrencia.
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  run_id: "47710616899"
```
