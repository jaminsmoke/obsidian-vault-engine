---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOMATIONS_LIST_REPO_AUTOMATIONS"
nombre: "Automatizaciones de agente de un repositorio"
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
  - "Automatizaciones de agente de un repositorio"
---

# Automatizaciones de agente de un repositorio

Tool `GITHUB_AGENT_AUTOMATIONS_LIST_REPO_AUTOMATIONS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOMATIONS_LIST_REPO_AUTOMATIONS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404 `not found`: la cuenta no tiene ninguna automatización de agente en `obsidian-composio-tools`, así que el id 1 no existe.

Sin ejemplo: el repositorio no tiene automatizaciones.
