---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_TASKS_GET_TASK_BY_REPO_AND_ID"
nombre: "Tarea de agente por repositorio e id"
familia: "Agentes y automatizaciones"
tipo: "lectura"
bloque_recomendado:
  - value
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
estado: "parcial"
aliases:
  - "Tarea de agente por repositorio e id"
---

# Tarea de agente por repositorio e id

Tool `GITHUB_AGENT_TASKS_GET_TASK_BY_REPO_AND_ID` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_TASKS_GET_TASK_BY_REPO_AND_ID`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 422 `validation_failed` por el mismo motivo: no existe la tarea indicada.

Sin ejemplo: no hay tareas en el repositorio.
