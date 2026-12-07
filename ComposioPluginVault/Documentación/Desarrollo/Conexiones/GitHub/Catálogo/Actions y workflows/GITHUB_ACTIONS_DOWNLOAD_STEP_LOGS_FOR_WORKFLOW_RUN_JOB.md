---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_DOWNLOAD_STEP_LOGS_FOR_WORKFLOW_RUN_JOB"
nombre: "Download step logs for a workflow run job"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - value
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
  - "Logs de un paso"
---

# Descargar los logs de un paso

Tool `GITHUB_ACTIONS_DOWNLOAD_STEP_LOGS_FOR_WORKFLOW_RUN_JOB` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_DOWNLOAD_STEP_LOGS_FOR_WORKFLOW_RUN_JOB`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value` con el dato principal
- **Limitaciones**: La respuesta no trae el texto del log sino `file.s3url`, una URL firmada de Cloudflare R2 que caduca en una hora. `job_id` y `run_id` viajan como texto: si se envían como número, Composio responde 400 `Input should be a valid string`.

> [!note] Respuesta verificada
> La respuesta no trae el texto del log sino file.s3url, una URL firmada de Cloudflare R2 que caduca en una hora.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_ACTIONS_DOWNLOAD_STEP_LOGS_FOR_WORKFLOW_RUN_JOB
path: file.s3url
label: Log del paso
format: link
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  job_id: "146275169542"
  step_number: 1
```
