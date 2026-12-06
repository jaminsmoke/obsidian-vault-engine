---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_JOBS_FOR_A_WORKFLOW_RUN"
nombre: "List jobs for a workflow run"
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
  - "Jobs de una ejecución"
---

# Jobs de una ejecución

Tool `GITHUB_LIST_JOBS_FOR_A_WORKFLOW_RUN` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_JOBS_FOR_A_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas del recurso
- **Limitaciones**: `filter` admite `latest` (por defecto) o `all` para incluir jobs de intentos anteriores. La ejecución `Release` de ejemplo tiene un único job.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_JOBS_FOR_A_WORKFLOW_RUN
path: jobs
label: Jobs
link: "{{html_url}}"
limit: 10
empty: Sin jobs.
refresh: manual
columns:
  - label: Job
    path: name
  - label: Estado
    path: status
  - label: Resultado
    path: conclusion
  - label: Runner
    path: runner_name
  - label: Inicio
    path: started_at
    format: date
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  run_id: "47710616899"
  per_page: 10
```
