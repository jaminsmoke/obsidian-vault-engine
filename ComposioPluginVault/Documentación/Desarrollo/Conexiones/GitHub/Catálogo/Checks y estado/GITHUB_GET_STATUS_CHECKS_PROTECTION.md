---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_STATUS_CHECKS_PROTECTION"
nombre: "Protección de checks de estado de una rama"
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
  - "Protección de checks de estado de una rama"
---

# Protección de checks de estado de una rama

Tool `GITHUB_GET_STATUS_CHECKS_PROTECTION` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_STATUS_CHECKS_PROTECTION`
- **Familia**: Checks y estado
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve 404 «Branch not protected»: `main` de `PersonalBar` no tiene protección de rama, así que no hay checks obligatorios.

Sin ejemplo: la rama no está protegida.
