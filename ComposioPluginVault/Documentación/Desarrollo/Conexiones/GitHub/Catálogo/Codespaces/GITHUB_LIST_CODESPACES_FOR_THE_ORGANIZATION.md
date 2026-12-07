---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CODESPACES_FOR_THE_ORGANIZATION"
nombre: "Codespaces de una organización"
familia: "Codespaces"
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
  - "Codespaces de una organización"
---

# Codespaces de una organización

Tool `GITHUB_LIST_CODESPACES_FOR_THE_ORGANIZATION` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CODESPACES_FOR_THE_ORGANIZATION`
- **Familia**: Codespaces
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` cuando la organización tenga Codespaces habilitados
- **Limitaciones**: Devuelve 404 `Not Found` en `SiberIA-Solutions` y también en `github`, así que el bloqueo no es de la organización de prueba: los codespaces de organización exigen un plan con Codespaces habilitados y administración sobre la organización, que esta conexión no tiene.

Lista los codespaces de una organización.

Sin ejemplo: la API responde 404 por plan y permisos, sin cuerpo con el que montar un bloque.
