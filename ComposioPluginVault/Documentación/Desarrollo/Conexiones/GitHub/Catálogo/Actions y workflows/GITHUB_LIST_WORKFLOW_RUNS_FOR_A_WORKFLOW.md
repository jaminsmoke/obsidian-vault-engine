---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_WORKFLOW_RUNS_FOR_A_WORKFLOW"
nombre: "List workflow runs for a workflow"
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
  - "Ejecuciones de un workflow"
---

# Ejecuciones de un workflow

Tool `GITHUB_LIST_WORKFLOW_RUNS_FOR_A_WORKFLOW` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_WORKFLOW_RUNS_FOR_A_WORKFLOW`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas del recurso
- **Limitaciones**: El workflow `CI` acumula 71 ejecuciones; `status`, `branch`, `actor` y `event` filtran la lista, y `exclude_pull_requests` recorta los PR asociados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_WORKFLOW_RUNS_FOR_A_WORKFLOW
path: workflow_runs
label: Ejecuciones
link: "{{html_url}}"
limit: 10
empty: Sin ejecuciones.
refresh: manual
columns:
  - label: Título
    path: display_title
  - label: Estado
    path: status
  - label: Resultado
    path: conclusion
  - label: Rama
    path: head_branch
  - label: Inicio
    path: created_at
    format: date
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  workflow_id: "442832947"
  per_page: 10
```
