---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PENDING_DEPLOYMENTS_FOR_A_WORKFLOW_RUN"
nombre: "Get pending deployments for a workflow run"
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
  - "Despliegues pendientes"
---

# Despliegues pendientes de una ejecución

Tool `GITHUB_GET_PENDING_DEPLOYMENTS_FOR_A_WORKFLOW_RUN` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_PENDING_DEPLOYMENTS_FOR_A_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `list`, `value`, `table`, `button`, `actions`, `form`
- **Recomendado**: `list` con un elemento por recurso
- **Limitaciones**: La ejecución de ejemplo no usa entornos con aprobación, así que la lista viene vacía; cada elemento trae `environment`, `wait_timer` y los usuarios que pueden aprobar.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_GET_PENDING_DEPLOYMENTS_FOR_A_WORKFLOW_RUN
path: pending_deployments
label: Despliegues pendientes
item: "{{environment.name}}"
subtitle: "{{current_user.login}}"
limit: 10
empty: Sin despliegues pendientes.
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  run_id: "47710616899"
```
