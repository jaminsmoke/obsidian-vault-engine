---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOMATIONS_LIST_REPO_AUTOMATION_TASKS"
nombre: "Tareas de una automatización"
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
  - "Tareas de una automatización"
---

# Tareas de una automatización

Tool `GITHUB_AGENT_AUTOMATIONS_LIST_REPO_AUTOMATION_TASKS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOMATIONS_LIST_REPO_AUTOMATION_TASKS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404 `automation_not_found` «Automation not found or you do not have access»: la automatización 1 no existe en el repositorio.

Sin ejemplo: la automatización 1 no existe.
