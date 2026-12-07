---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_GET_STATUS_FOR_ORG"
nombre: "Estado de una migración de la organización"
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
  - "Estado de una migración de la organización"
---

# Estado de una migración de la organización

Tool `GITHUB_MIGRATIONS_GET_STATUS_FOR_ORG` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_GET_STATUS_FOR_ORG`
- **Familia**: Checks y estado
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve 404 por el mismo motivo: `SiberIA-Solutions` no tiene migraciones.

Sin ejemplo: la organización no tiene migraciones.
