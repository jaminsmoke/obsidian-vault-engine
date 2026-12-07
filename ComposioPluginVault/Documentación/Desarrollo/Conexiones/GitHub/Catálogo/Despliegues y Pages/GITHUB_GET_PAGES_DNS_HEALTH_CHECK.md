---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PAGES_DNS_HEALTH_CHECK"
nombre: "Comprobación de DNS de Pages"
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
  - "Comprobación de DNS de Pages"
---

# Comprobación de DNS de Pages

Tool `GITHUB_GET_PAGES_DNS_HEALTH_CHECK` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_PAGES_DNS_HEALTH_CHECK`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: La tool corta con un mensaje propio: el sitio no tiene dominio propio (CNAME), así que no hay DNS que comprobar.

Sin ejemplo: el sitio no tiene dominio propio (CNAME).
