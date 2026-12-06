---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_WORKFLOW_RUN_JOB"
nombre: "Get a job for a workflow run"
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
  - "Job de una ejecución"
---

# Consultar un job

Tool `GITHUB_GET_WORKFLOW_RUN_JOB` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_WORKFLOW_RUN_JOB`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: `steps` llega como lista de 10 pasos; para verla conviene un bloque `table` aparte con `path: steps`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_WORKFLOW_RUN_JOB
label: Job
refresh: manual
props:
  - path: name
    label: Nombre
  - path: status
    label: Estado
  - path: conclusion
    label: Resultado
  - path: runner_name
    label: Runner
  - path: started_at
    label: Inicio
    format: date
  - path: completed_at
    label: Fin
    format: date
  - path: html_url
    label: Enlace
    format: link
args:
  owner: jaminsmoke
  repo: Freemings
  job_id: "144344677500"
```
