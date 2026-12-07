---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CUSTOM_DEPLOYMENT_PROTECTION_RULE"
nombre: "Regla personalizada de protección"
familia: "Despliegues y Pages"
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
  - "Regla personalizada de protección"
---

# Regla personalizada de protección

Tool `GITHUB_GET_CUSTOM_DEPLOYMENT_PROTECTION_RULE` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CUSTOM_DEPLOYMENT_PROTECTION_RULE`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve 404: sin apps de protección instaladas no existe ninguna regla personalizada que consultar.

Sin ejemplo: no hay reglas personalizadas de protección.
