---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DETAILS_ABOUT_A_CODESPACE_EXPORT"
nombre: "Detalle de una exportación de codespace"
familia: "Codespaces"
tipo: "lectura"
bloque_recomendado:
  - fields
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
  - "Detalle de una exportación de codespace"
---

# Detalle de una exportación de codespace

Tool `GITHUB_GET_DETAILS_ABOUT_A_CODESPACE_EXPORT` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_DETAILS_ABOUT_A_CODESPACE_EXPORT`
- **Familia**: Codespaces
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando exista una exportación
- **Limitaciones**: Devuelve 404 porque no hay codespaces ni exportaciones en la cuenta: el endpoint necesita un codespace real y un `export_id` emitido por una exportación previa. Los valores del ejemplo son ficticios.

Consulta el estado y la URL de descarga de una exportación concreta de un codespace.

Sin ejemplo: no hay codespaces ni exportaciones en la cuenta.
