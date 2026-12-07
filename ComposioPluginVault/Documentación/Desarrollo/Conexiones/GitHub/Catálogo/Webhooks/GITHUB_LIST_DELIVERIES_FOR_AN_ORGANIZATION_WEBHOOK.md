---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_DELIVERIES_FOR_AN_ORGANIZATION_WEBHOOK"
nombre: "Entregas de un webhook de organización"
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
  - "Entregas de un webhook de organización"
---

# Entregas de un webhook de organización

Tool `GITHUB_LIST_DELIVERIES_FOR_AN_ORGANIZATION_WEBHOOK` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_DELIVERIES_FOR_AN_ORGANIZATION_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `list` cuando la conexión tenga administración de la organización
- **Limitaciones**: Responde 404 en `/orgs/SiberIA-Solutions/hooks/1/deliveries`; depende del mismo permiso `admin:org` que el resto de webhooks de organización.

Lista las entregas de un webhook de organización.

Sin ejemplo: la API responde 404 por falta de administración de la organización.
