---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_TASKS_LIST_TASKS_FOR_REPO"
nombre: "Tareas de agente de un repositorio"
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
  - "Tareas de agente de un repositorio"
---

# Tareas de agente de un repositorio

Tool `GITHUB_AGENT_TASKS_LIST_TASKS_FOR_REPO` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_TASKS_LIST_TASKS_FOR_REPO`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Responde `tasks: []`. La llamada responde con la lista vacía (0 tareas): la cuenta no tiene elementos y sin ellos no se puede validar la plantilla del bloque.

Sin ejemplo: el repositorio no tiene tareas.
