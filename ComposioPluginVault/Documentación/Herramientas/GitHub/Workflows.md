---
tags:
  - composio
  - herramientas
  - github
---

# Workflows

Parte de [[GitHub]].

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
