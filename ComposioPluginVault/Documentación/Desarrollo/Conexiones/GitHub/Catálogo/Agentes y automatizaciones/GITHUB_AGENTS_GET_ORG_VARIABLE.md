---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_GET_ORG_VARIABLE"
nombre: "Variable de agente de la organización"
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
  - "Variable de agente de la organización"
---

# Variable de agente de la organización

Tool `GITHUB_AGENTS_GET_ORG_VARIABLE` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_GET_ORG_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404 «Agent variables are not available for this organization»: la organización no tiene variables de agente.

Sin ejemplo: la organización no tiene variables de agente.
