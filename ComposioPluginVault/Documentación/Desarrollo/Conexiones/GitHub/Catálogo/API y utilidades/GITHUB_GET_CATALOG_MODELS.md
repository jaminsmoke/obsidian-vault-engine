---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CATALOG_MODELS"
nombre: "Modelos del catálogo"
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
  - "Modelos del catálogo"
---

# Modelos del catálogo

Tool `GITHUB_GET_CATALOG_MODELS` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CATALOG_MODELS`
- **Familia**: API y utilidades
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy no hay datos
- **Limitaciones**: La respuesta viene vacía y la tool falla al parsearla («Expecting value: line 1 column 1»): el endpoint del catálogo de modelos no devuelve JSON utilizable con esta cuenta.

Sin ejemplo: la respuesta del catálogo viene vacía.
