---
tags:
  - composio
  - github-tool
slug: "GITHUB_API_INSIGHTS_GET_SUMMARY_STATS_BY_USER"
nombre: "Resumen de API Insights por usuario"
familia: "Usuarios y perfil"
tipo: "lectura"
estado: "parcial"
aliases:
  - "API Insights resumen"
---
# Resumen de API Insights por usuario

Tool `GITHUB_API_INSIGHTS_GET_SUMMARY_STATS_BY_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` en `/orgs/SiberIA-Solutions/api-insights/summary-stats/{user}` con `user_id=80690017` y `min_timestamp=2026-11-01T00:00:00Z`. La cuenta es admin de la org (`role: admin`), así que no es un problema de permisos: GitHub ya no expone los endpoints de API Insights.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
