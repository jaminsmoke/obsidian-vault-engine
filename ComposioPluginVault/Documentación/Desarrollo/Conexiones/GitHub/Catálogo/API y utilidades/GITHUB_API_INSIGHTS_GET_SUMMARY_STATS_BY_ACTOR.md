---
tags:
  - composio
  - github-tool
slug: "GITHUB_API_INSIGHTS_GET_SUMMARY_STATS_BY_ACTOR"
nombre: "Resumen de API insights por actor"
familia: "API y utilidades"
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
  - "Resumen de API insights por actor"
---

# Resumen de API insights por actor

Tool `GITHUB_API_INSIGHTS_GET_SUMMARY_STATS_BY_ACTOR` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_API_INSIGHTS_GET_SUMMARY_STATS_BY_ACTOR`
- **Familia**: API y utilidades
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy no hay datos
- **Limitaciones**: Devuelve 404 en `SiberIA-Solutions`: las API insights exigen GitHub Enterprise Cloud con la métrica habilitada. La tool además solo acepta tipos de actor de token (`installation`, `classic_pat`, `fine_grained_pat`, `oauth_app`), no `user`.

Sin ejemplo: la organización no tiene API insights.
