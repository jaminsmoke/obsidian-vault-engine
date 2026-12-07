---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_LIST_ORG_SECRETS"
nombre: "Secretos de agente de la organización"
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
  - "Secretos de agente de la organización"
---

# Secretos de agente de la organización

Tool `GITHUB_AGENTS_LIST_ORG_SECRETS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_LIST_ORG_SECRETS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 403 «You must be an org admin or have the actions secrets fine-grained permission».

Sin ejemplo: falta administración de la organización.
