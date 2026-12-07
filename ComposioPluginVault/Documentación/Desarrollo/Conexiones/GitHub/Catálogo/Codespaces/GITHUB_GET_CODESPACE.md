---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CODESPACE"
nombre: "Detalle de un codespace"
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
  - "Detalle de un codespace"
---

# Detalle de un codespace

Tool `GITHUB_GET_CODESPACE` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CODESPACE`
- **Familia**: Codespaces
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga codespaces
- **Limitaciones**: Devuelve 404 con cualquier nombre porque la cuenta no tiene ningún codespace: el listado propio da `total_count: 0`. El nombre del ejemplo es ficticio.

Lee el detalle de un codespace de la cuenta autenticada por su nombre.

Sin ejemplo: no hay codespaces en la cuenta y la API responde 404.
