---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_LIST_ORG_VARIABLES"
nombre: "Variables de agente de la organización"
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
  - "Variables de agente de la organización"
---

# Variables de agente de la organización

Tool `GITHUB_AGENTS_LIST_ORG_VARIABLES` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_LIST_ORG_VARIABLES`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404: las variables de agente no están disponibles en esta organización.

Sin ejemplo: la organización no tiene variables de agente.
