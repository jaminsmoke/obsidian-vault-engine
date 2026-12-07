---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_GET_COPILOT_CODING_AGENT_PERMS_ORG"
nombre: "Permisos del agente de código en la organización"
familia: "Copilot"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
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
  - "Permisos del agente de código en la organización"
---

# Permisos del agente de código en la organización

Tool `GITHUB_COPILOT_GET_COPILOT_CODING_AGENT_PERMS_ORG` · lectura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_GET_COPILOT_CODING_AGENT_PERMS_ORG`
- **Familia**: Copilot
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada
- **Limitaciones**: Devuelve 404: la organización no tiene Copilot coding agent habilitado, así que no hay política que leer.

Sin ejemplo: la organización no tiene el agente de código habilitado.
