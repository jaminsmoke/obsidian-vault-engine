---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_REVIEW_HISTORY_FOR_A_WORKFLOW_RUN"
nombre: "Get the review history for a workflow run"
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
  - "Revisiones de una ejecución"
---

# Historial de revisiones de una ejecución

Tool `GITHUB_GET_THE_REVIEW_HISTORY_FOR_A_WORKFLOW_RUN` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_THE_REVIEW_HISTORY_FOR_A_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `list`, `value`, `table`, `button`, `actions`, `form`
- **Recomendado**: `list` con un elemento por recurso
- **Limitaciones**: Solo hay revisiones cuando la ejecución pasa por entornos protegidos; en la ejecución de ejemplo la lista viene vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_GET_THE_REVIEW_HISTORY_FOR_A_WORKFLOW_RUN
path: reviews
label: Revisiones
item: "{{user.login}}"
subtitle: "{{state}}"
limit: 10
empty: Sin revisiones.
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  run_id: "47710616899"
```
