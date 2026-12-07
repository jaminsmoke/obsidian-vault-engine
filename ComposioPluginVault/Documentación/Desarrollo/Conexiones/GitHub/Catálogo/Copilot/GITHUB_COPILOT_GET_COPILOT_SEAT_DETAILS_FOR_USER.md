---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_GET_COPILOT_SEAT_DETAILS_FOR_USER"
nombre: "Asiento de Copilot de una persona"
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
  - "Asiento de Copilot de una persona"
---

# Asiento de Copilot de una persona

Tool `GITHUB_COPILOT_GET_COPILOT_SEAT_DETAILS_FOR_USER` · lectura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_GET_COPILOT_SEAT_DETAILS_FOR_USER`
- **Familia**: Copilot
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada
- **Limitaciones**: Devuelve 404: la cuenta no tiene asiento de Copilot en la organización.

Sin ejemplo: no hay asiento de Copilot que consultar.
