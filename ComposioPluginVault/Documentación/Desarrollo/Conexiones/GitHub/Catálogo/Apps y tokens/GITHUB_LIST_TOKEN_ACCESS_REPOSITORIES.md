---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_TOKEN_ACCESS_REPOSITORIES"
nombre: "Repositorios de un PAT aprobado"
familia: "Apps y tokens"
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
  - "Repositorios de un PAT aprobado"
---

# Repositorios de un PAT aprobado

Tool `GITHUB_LIST_TOKEN_ACCESS_REPOSITORIES` · lectura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_TOKEN_ACCESS_REPOSITORIES`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el primer repositorio accesible
- **Limitaciones**: Con `pat_id: 1` responde 404 en `/orgs/SiberIA-Solutions/personal-access-tokens/1/repositories`: la organización no tiene tokens fine-grained registrados.

Lista los repositorios a los que accede un token de acceso personal fine-grained aprobado en la organización.

Sin ejemplo: no hay tokens fine-grained en la organización.

