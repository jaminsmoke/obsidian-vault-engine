---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CODESPACES_FOR_A_USER_IN_ORGANIZATION"
nombre: "Codespaces de un miembro de la organización"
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
  - "Codespaces de un miembro de la organización"
---

# Codespaces de un miembro de la organización

Tool `GITHUB_LIST_CODESPACES_FOR_A_USER_IN_ORGANIZATION` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CODESPACES_FOR_A_USER_IN_ORGANIZATION`
- **Familia**: Codespaces
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` cuando la organización tenga Codespaces habilitados
- **Limitaciones**: Responde 404 en `/orgs/SiberIA-Solutions/members/jaminsmoke/codespaces`, el mismo bloqueo que el listado por organización: falta plan con Codespaces y administración sobre la organización.

Lista los codespaces de un miembro concreto dentro de una organización.

Sin ejemplo: la API responde 404 por plan y permisos.
