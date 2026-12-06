---
tags:
  - composio
  - github-tool
slug: "GITHUB_CAMPAIGNS_LIST_ORG_CAMPAIGNS"
nombre: "List campaigns for an organization"
familia: "Campañas de seguridad"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Campañas de una organización"
---

# Campañas de una organización

Tool `GITHUB_CAMPAIGNS_LIST_ORG_CAMPAIGNS` · lectura · Campañas de seguridad.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de una organización con permisos
- **Limitación**: La llamada a `github` devolvió 404. El endpoint requiere que el usuario autenticado sea propietario o security manager de la organización y que el token tenga el scope `security_events`; con la cuenta actual no hay una organización válida para probar.
- **Alternativa**: Usar una organización propia con campañas de seguridad y un token con `security_events`.

## Pendiente

La tool existe y acepta `org`, `state`, `sort`, `direction`, `page` y `per_page`, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo.
