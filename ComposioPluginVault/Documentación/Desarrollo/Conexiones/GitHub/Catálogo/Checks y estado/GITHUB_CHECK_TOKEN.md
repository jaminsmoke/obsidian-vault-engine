---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_TOKEN"
nombre: "Comprobar un token de OAuth"
familia: "Checks y estado"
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
  - "Comprobar un token de OAuth"
---

# Comprobar un token de OAuth

Tool `GITHUB_CHECK_TOKEN` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_TOKEN`
- **Familia**: Checks y estado
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve 404 con un `client_id` y un token ficticios: hace falta un par real de una OAuth app para validarlo.

Sin ejemplo: no hay credenciales reales de OAuth app.
