---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_WORKFLOW_RUNS_FOR_A_REPOSITORY"
nombre: "List workflow runs for a repository"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - table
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
  - "Workflows"
---

# Workflows

Tool `GITHUB_LIST_WORKFLOW_RUNS_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_WORKFLOW_RUNS_FOR_A_REPOSITORY`
- **Familia**: Acciones
- **Bloques compatibles**: `table`, `list`, `button`, `actions`
- **Recomendado**: `table` con estado, resultado y fecha
- **Limitaciones**: Necesita `owner`/`repo`. Si el repo no tiene Actions, la lista está vacía y se muestra `empty`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


Ejecuciones de GitHub Actions:

```composio
type: table
tool: GITHUB_LIST_WORKFLOW_RUNS_FOR_A_REPOSITORY
path: workflow_runs
label: Ejecuciones
link: "{{html_url}}"
limit: 10
empty: Sin ejecuciones.
refresh: manual
columns:
  - label: Workflow
    path: name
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
  repo: Freemings
  per_page: 10
```

Si un repo no tiene Actions, la tool devuelve la lista vacía y se muestra el texto de `empty`.

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_WORKFLOW_RUNS_FOR_A_REPOSITORY
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: Freemings
  required: true
- key: branch
  label: Rama
  type: select
  options:
  - main
  optionsFrom:
    tool: GITHUB_LIST_BRANCHES
    pages: 10
    args:
      owner: '{{owner}}'
      repo: '{{repo}}'
      per_page: 100
    path: branches
    valuePath: name
    labelPath: name
- key: status
  label: Estado
  type: select
  options:
  - completed
  - action_required
  - cancelled
  - failure
  - neutral
  - skipped
  - stale
  - success
  - timed_out
  - in_progress
  - queued
  - requested
  - waiting
  - pending
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 10
```
