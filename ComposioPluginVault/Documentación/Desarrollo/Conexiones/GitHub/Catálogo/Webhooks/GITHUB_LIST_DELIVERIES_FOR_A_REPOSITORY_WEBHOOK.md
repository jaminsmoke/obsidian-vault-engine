---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_DELIVERIES_FOR_A_REPOSITORY_WEBHOOK"
nombre: "Entregas de un webhook de repositorio"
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
  - "Entregas de un webhook de repositorio"
---

# Entregas de un webhook de repositorio

Tool `GITHUB_LIST_DELIVERIES_FOR_A_REPOSITORY_WEBHOOK` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_DELIVERIES_FOR_A_REPOSITORY_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `list` cuando el webhook tenga entregas
- **Limitaciones**: El webhook real de `PersonalBar` todavía no ha recibido ninguna entrega: devuelve `{"details": []}` y su `last_response.status` sigue en `unused`. Sin entregas no hay elementos con los que validar la plantilla ni un `delivery_id` real para la ficha de detalle.

Lista las entregas de un webhook de repositorio con su estado y su código de respuesta.

Sin ejemplo: el webhook no tiene entregas y la API devuelve `details` vacío.
