---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_MERGE_GET_AGENT_MERGE_ENROLLMENT"
nombre: "Inscripción del agente de merge"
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
  - "Inscripción del agente de merge"
---

# Inscripción del agente de merge

Tool `GITHUB_AGENT_MERGE_GET_AGENT_MERGE_ENROLLMENT` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_MERGE_GET_AGENT_MERGE_ENROLLMENT`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404 «Not found.»: el pull request 1 no existe en `obsidian-composio-tools`, así que no hay inscripción que consultar.

Sin ejemplo: el pull request 1 no existe.
