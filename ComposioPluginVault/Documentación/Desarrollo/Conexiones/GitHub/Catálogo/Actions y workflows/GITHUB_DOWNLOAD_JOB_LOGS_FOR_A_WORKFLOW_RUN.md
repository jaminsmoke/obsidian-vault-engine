---
tags:
  - composio
  - github-tool
slug: "GITHUB_DOWNLOAD_JOB_LOGS_FOR_A_WORKFLOW_RUN"
nombre: "Download job logs for a workflow run"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - value
  - button
  - actions
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Logs de un job"
---

# Descargar los logs de un job

Tool `GITHUB_DOWNLOAD_JOB_LOGS_FOR_A_WORKFLOW_RUN` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DOWNLOAD_JOB_LOGS_FOR_A_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `value`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: A diferencia de los demás downloads, aquí el texto del log llega completo en `details` (varios miles de caracteres), así que se documenta con `form` para no volcar el log entero al abrir la nota.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DOWNLOAD_JOB_LOGS_FOR_A_WORKFLOW_RUN
label: Logs de un job
submit: Ejecutar
description: Descarga el log completo del job como texto.
result: notice
fields:
- key: job_id
  label: ID del job
  default: "144344677500"
  required: true
args:
  owner: jaminsmoke
  repo: Freemings
```
