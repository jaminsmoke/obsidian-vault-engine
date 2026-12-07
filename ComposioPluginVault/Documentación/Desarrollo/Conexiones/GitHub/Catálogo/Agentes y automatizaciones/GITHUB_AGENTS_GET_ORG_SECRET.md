---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_GET_ORG_SECRET"
nombre: "Secreto de agente de la organización"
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
  - "Secreto de agente de la organización"
---

# Secreto de agente de la organización

Tool `GITHUB_AGENTS_GET_ORG_SECRET` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_GET_ORG_SECRET`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 403 por falta de administración. Además, el valor de un secreto nunca se devuelve: solo sus metadatos.

Sin ejemplo: falta administración de la organización.
