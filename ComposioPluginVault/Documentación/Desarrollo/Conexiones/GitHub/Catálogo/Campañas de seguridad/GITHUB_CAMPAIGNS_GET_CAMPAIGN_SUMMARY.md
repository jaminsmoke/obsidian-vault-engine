---
tags:
  - composio
  - github-tool
slug: "GITHUB_CAMPAIGNS_GET_CAMPAIGN_SUMMARY"
nombre: "Resumen de una campaña de seguridad"
familia: "Campañas de seguridad"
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
  - "Resumen de una campaña de seguridad"
---

# Resumen de una campaña de seguridad

Tool `GITHUB_CAMPAIGNS_GET_CAMPAIGN_SUMMARY` · lectura · Campañas de seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CAMPAIGNS_GET_CAMPAIGN_SUMMARY`
- **Familia**: Campañas de seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` cuando la API devuelva datos
- **Limitaciones**: Responde 404 «Campaign not found» para `campaign_number` 1: no existe ninguna campaña en `SiberIA-Solutions`, así que no hay resumen que leer. Requiere ser propietario o responsable de seguridad de la organización.

Lee el resumen de una campaña de seguridad: repositorios, alertas y estado.

Sin ejemplo: no hay campañas en la organización y la API responde 404.
