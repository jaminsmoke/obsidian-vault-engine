---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_WEBHOOK_DELIVERY"
nombre: "Detalle de una entrega de webhook de repositorio"
familia: "Webhooks"
tipo: "lectura"
bloque_recomendado:
  - fields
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
  - "Detalle de una entrega de webhook de repositorio"
---

# Detalle de una entrega de webhook de repositorio

Tool `GITHUB_GET_REPOSITORY_WEBHOOK_DELIVERY` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_WEBHOOK_DELIVERY`
- **Familia**: Webhooks
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando exista una entrega
- **Limitaciones**: Devuelve 404 con `delivery_id` 1 porque el webhook de `PersonalBar` no tiene entregas (su listado da `details` vacío), así que no existe ningún id real que consultar.

Lee una entrega concreta de un webhook de repositorio por su id.

Sin ejemplo: no hay entregas registradas en el webhook de prueba y la API responde 404.
