---
tags:
  - composio
  - github-tool
slug: "GITHUB_DOWNLOAD_WORKFLOW_RUN_LOGS"
nombre: "Download workflow run logs"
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
  - "Logs de una ejecución"
---

# Descargar los logs de una ejecución

Tool `GITHUB_DOWNLOAD_WORKFLOW_RUN_LOGS` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DOWNLOAD_WORKFLOW_RUN_LOGS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value` con el dato principal
- **Limitaciones**: La URL de `logs_archive.s3url` caduca en una hora. Este endpoint descarga todos los intentos; para uno concreto usa [[GITHUB_DOWNLOAD_WORKFLOW_RUN_ATTEMPT_LOGS]].

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_DOWNLOAD_WORKFLOW_RUN_LOGS
path: logs_archive.s3url
label: Archivo de logs
format: link
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  run_id: "47710616899"
```
