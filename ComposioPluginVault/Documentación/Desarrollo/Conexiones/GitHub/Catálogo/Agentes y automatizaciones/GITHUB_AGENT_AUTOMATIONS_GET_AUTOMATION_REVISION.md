---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOMATIONS_GET_AUTOMATION_REVISION"
nombre: "Revisión de una automatización"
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
  - "Revisión de una automatización"
---

# Revisión de una automatización

Tool `GITHUB_AGENT_AUTOMATIONS_GET_AUTOMATION_REVISION` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOMATIONS_GET_AUTOMATION_REVISION`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404 `not found`: la cuenta no tiene ninguna automatización de agente en `obsidian-composio-tools`, así que el id 1 no existe.

Sin ejemplo: la automatización 1 no existe.
