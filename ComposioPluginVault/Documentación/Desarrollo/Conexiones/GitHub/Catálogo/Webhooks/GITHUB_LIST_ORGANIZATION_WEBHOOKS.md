---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORGANIZATION_WEBHOOKS"
nombre: "Webhooks de una organización"
familia: "Webhooks"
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
  - "Webhooks de una organización"
---

# Webhooks de una organización

Tool `GITHUB_LIST_ORGANIZATION_WEBHOOKS` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORGANIZATION_WEBHOOKS`
- **Familia**: Webhooks
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la conexión tenga administración de la organización
- **Limitaciones**: Devuelve 404 en `SiberIA-Solutions` y también en `github`, así que no es un problema de la organización de prueba: los webhooks de organización exigen el scope `admin:org`, que esta conexión no tiene.

Lista los webhooks configurados en una organización.

Sin ejemplo: la API responde 404 por falta de administración de la organización.
