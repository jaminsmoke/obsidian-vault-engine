---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ORGANIZATION_WEBHOOK"
nombre: "Detalle de un webhook de organización"
familia: "Webhooks"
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
  - "Detalle de un webhook de organización"
---

# Detalle de un webhook de organización

Tool `GITHUB_GET_AN_ORGANIZATION_WEBHOOK` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ORGANIZATION_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la conexión tenga administración de la organización
- **Limitaciones**: Responde 404 en `/orgs/SiberIA-Solutions/hooks/1` por el mismo bloqueo que el listado: falta `admin:org` en la conexión.

Lee un webhook concreto de una organización por su id.

Sin ejemplo: la API responde 404 por falta de administración de la organización.
