---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOS_LIST_AVAIL_REPO_AUTO_TOOLS"
nombre: "Herramientas disponibles para automatizaciones"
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
  - "Herramientas disponibles para automatizaciones"
---

# Herramientas disponibles para automatizaciones

Tool `GITHUB_AGENT_AUTOS_LIST_AVAIL_REPO_AUTO_TOOLS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOS_LIST_AVAIL_REPO_AUTO_TOOLS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404: el endpoint solo responde cuando el repositorio tiene automatizaciones de agente habilitadas.

Sin ejemplo: el repositorio no tiene automatizaciones.
