---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_WEBHOOK_CONFIGURATION_FOR_AN_ORGANIZATION"
nombre: "Configuración de un webhook de organización"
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
  - "Configuración de un webhook de organización"
---

# Configuración de un webhook de organización

Tool `GITHUB_GET_A_WEBHOOK_CONFIGURATION_FOR_AN_ORGANIZATION` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_WEBHOOK_CONFIGURATION_FOR_AN_ORGANIZATION`
- **Familia**: Webhooks
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la conexión tenga administración de la organización
- **Limitaciones**: Responde 404 en `/orgs/SiberIA-Solutions/hooks/1/config`; sin webhooks de organización accesibles no hay configuración que leer.

Lee solo la configuración de entrega de un webhook de organización.

Sin ejemplo: la API responde 404 por falta de administración de la organización.
