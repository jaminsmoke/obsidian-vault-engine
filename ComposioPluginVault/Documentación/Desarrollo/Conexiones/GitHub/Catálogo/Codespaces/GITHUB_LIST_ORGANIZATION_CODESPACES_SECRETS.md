---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORGANIZATION_CODESPACES_SECRETS"
nombre: "Secretos de Codespaces de la organización"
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
  - "Secretos de Codespaces de la organización"
---

# Secretos de Codespaces de la organización

Tool `GITHUB_LIST_ORGANIZATION_CODESPACES_SECRETS` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORGANIZATION_CODESPACES_SECRETS`
- **Familia**: Codespaces
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` cuando la organización tenga Codespaces habilitados
- **Limitaciones**: Responde 404 en `/orgs/SiberIA-Solutions/codespaces/secrets` por el mismo bloqueo que el resto de la familia: la organización no tiene Codespaces habilitados y la conexión carece de administración sobre ella.

Lista los secretos de Codespaces compartidos por una organización.

Sin ejemplo: la API responde 404 por plan y permisos.
