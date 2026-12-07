---
tags:
  - composio
  - github-tool
slug: "GITHUB_CAMPAIGNS_LIST_ORG_CAMPAIGNS"
nombre: "Campañas de seguridad de la organización"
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
  - "Campañas de seguridad de la organización"
---

# Campañas de seguridad de la organización

Tool `GITHUB_CAMPAIGNS_LIST_ORG_CAMPAIGNS` · lectura · Campañas de seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CAMPAIGNS_LIST_ORG_CAMPAIGNS`
- **Familia**: Campañas de seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` cuando la API devuelva datos
- **Limitaciones**: Devuelve `{"details": []}`: `SiberIA-Solutions` no tiene campañas de seguridad y la tool no incluye un total, así que no hay elementos con los que validar la plantilla. Requiere ser propietario o responsable de seguridad de la organización.

Lista las campañas de seguridad de una organización con su estado y progreso.

Sin ejemplo: la organización no tiene campañas y la API devuelve `details` vacío.
