---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SPACES_LIST_FOR_USER"
nombre: "Copilot Spaces de la cuenta"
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
  - "Copilot Spaces de la cuenta"
---

# Copilot Spaces de la cuenta

Tool `GITHUB_COPILOT_SPACES_LIST_FOR_USER` · lectura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SPACES_LIST_FOR_USER`
- **Familia**: Copilot
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada
- **Limitaciones**: La llamada responde `spaces: []`: la cuenta no tiene Spaces, así que no hay ningún campo real con el que validar la plantilla del bloque.

Sin ejemplo: la cuenta no tiene Spaces (lista vacía), sin campos que validar.
