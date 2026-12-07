---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SPACES_GET_RESOURCE_FOR_USER"
nombre: "Recurso de un Space de la cuenta"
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
  - "Recurso de un Space de la cuenta"
---

# Recurso de un Space de la cuenta

Tool `GITHUB_COPILOT_SPACES_GET_RESOURCE_FOR_USER` · lectura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SPACES_GET_RESOURCE_FOR_USER`
- **Familia**: Copilot
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada
- **Limitaciones**: Devuelve 404: el Space 1 no existe en la cuenta.

Sin ejemplo: la cuenta no tiene Copilot Spaces.
