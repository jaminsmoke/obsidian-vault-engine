---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATIONS"
nombre: "Automatizaciones de agente de la cuenta"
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
  - "Automatizaciones de agente de la cuenta"
---

# Automatizaciones de agente de la cuenta

Tool `GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATIONS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATIONS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Responde `details: []`. La llamada responde con la lista vacía (0 automatizaciones): la cuenta no tiene elementos y sin ellos no se puede validar la plantilla del bloque.

Sin ejemplo: la cuenta no tiene automatizaciones.
