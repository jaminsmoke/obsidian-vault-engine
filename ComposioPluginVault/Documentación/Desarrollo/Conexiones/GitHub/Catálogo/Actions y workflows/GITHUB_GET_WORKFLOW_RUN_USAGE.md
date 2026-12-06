---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_WORKFLOW_RUN_USAGE"
nombre: "Get workflow run usage"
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
  - "Consumo de una ejecución"
---

# Consumo de una ejecución

Tool `GITHUB_GET_WORKFLOW_RUN_USAGE` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_WORKFLOW_RUN_USAGE`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Las claves de `billable` son los sistemas operativos en mayúsculas (`UBUNTU`, `WINDOWS`, `MACOS`) y solo aparecen los que se usaron.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_WORKFLOW_RUN_USAGE
label: Consumo
refresh: manual
props:
  - path: run_duration_ms
    label: Duración (ms)
  - path: billable.UBUNTU.jobs
    label: Jobs Ubuntu
  - path: billable.UBUNTU.total_ms
    label: Ms Ubuntu
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  run_id: "47710616899"
```
