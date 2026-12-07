---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_GET_ORGANIZATION_CODE_REVIEW_SETTINGS"
nombre: "Ajustes de revisión de código de la organización"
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
  - "Ajustes de revisión de código de la organización"
---

# Ajustes de revisión de código de la organización

Tool `GITHUB_COPILOT_GET_ORGANIZATION_CODE_REVIEW_SETTINGS` · lectura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_GET_ORGANIZATION_CODE_REVIEW_SETTINGS`
- **Familia**: Copilot
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada
- **Limitaciones**: Devuelve 403 «You must have admin rights to the organization».

Sin ejemplo: falta rol de administración en la organización.
