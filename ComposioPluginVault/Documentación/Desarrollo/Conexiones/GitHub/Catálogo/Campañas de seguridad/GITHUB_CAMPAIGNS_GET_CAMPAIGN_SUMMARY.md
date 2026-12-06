---
tags:
  - composio
  - github-tool
slug: "GITHUB_CAMPAIGNS_GET_CAMPAIGN_SUMMARY"
nombre: "Get a campaign for an organization"
familia: "Campañas de seguridad"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Resumen de campaña"
---

# Resumen de campaña

Tool `GITHUB_CAMPAIGNS_GET_CAMPAIGN_SUMMARY` · lectura · Campañas de seguridad.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de una campaña real con permisos
- **Limitación**: La llamada a `github` con `campaign_number: 1` devolvió 404. El endpoint requiere ser propietario o security manager de la organización y un token con `security_events`; con la cuenta actual no hay una campaña accesible para probar.
- **Alternativa**: Usar una organización propia con campañas y un token con `security_events`.

## Pendiente

La tool existe y acepta `org` y `campaign_number`, pero no hay respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo.
