---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_WEBHOOK_DELIVERY_FOR_AN_ORGANIZATION_WEBHOOK"
nombre: "Detalle de una entrega de webhook de organización"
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
  - "Detalle de una entrega de webhook de organización"
---

# Detalle de una entrega de webhook de organización

Tool `GITHUB_GET_A_WEBHOOK_DELIVERY_FOR_AN_ORGANIZATION_WEBHOOK` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_WEBHOOK_DELIVERY_FOR_AN_ORGANIZATION_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando exista una entrega
- **Limitaciones**: Responde 404 en `/orgs/SiberIA-Solutions/hooks/1/deliveries/1`: no hay webhooks de organización accesibles ni entregas que consultar.

Lee una entrega concreta de un webhook de organización por su id.

Sin ejemplo: la API responde 404 por falta de administración de la organización.
