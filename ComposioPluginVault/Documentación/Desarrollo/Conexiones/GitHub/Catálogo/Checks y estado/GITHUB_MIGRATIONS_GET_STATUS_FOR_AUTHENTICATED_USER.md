---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_GET_STATUS_FOR_AUTHENTICATED_USER"
nombre: "Estado de una migración de la cuenta"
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
  - "Estado de una migración de la cuenta"
---

# Estado de una migración de la cuenta

Tool `GITHUB_MIGRATIONS_GET_STATUS_FOR_AUTHENTICATED_USER` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_GET_STATUS_FOR_AUTHENTICATED_USER`
- **Familia**: Checks y estado
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: GitHub no permite crear migraciones en cuentas personales: `POST /user/migrations` responde 403 «Authorization failed» incluso con `repo` y `workflow`, así que no hay ningún `migration_id` que consultar.

Sin ejemplo: no hay migraciones en la cuenta.
