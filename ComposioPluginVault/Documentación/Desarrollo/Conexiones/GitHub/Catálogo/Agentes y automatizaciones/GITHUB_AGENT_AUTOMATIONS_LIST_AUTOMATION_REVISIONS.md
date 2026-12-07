---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATION_REVISIONS"
nombre: "Revisiones de una automatización"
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
  - "Revisiones de una automatización"
---

# Revisiones de una automatización

Tool `GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATION_REVISIONS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATION_REVISIONS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404 `not found`: la cuenta no tiene ninguna automatización de agente en `obsidian-composio-tools`, así que el id 1 no existe.

Sin ejemplo: la automatización 1 no existe.
