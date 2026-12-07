---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPO_ACCESS_BY_TOKEN"
nombre: "Repositorios solicitados por un PAT"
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
  - "Repositorios solicitados por un PAT"
---

# Repositorios solicitados por un PAT

Tool `GITHUB_LIST_REPO_ACCESS_BY_TOKEN` · lectura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPO_ACCESS_BY_TOKEN`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el primer repositorio solicitado
- **Limitaciones**: Con `pat_request_id: 1` responde 404 en `/orgs/SiberIA-Solutions/personal-access-token-requests/1/repositories`: la organización no tiene solicitudes de acceso de tokens fine-grained.

Lista los repositorios que un token de acceso personal fine-grained ha solicitado en una organización.

Sin ejemplo: no hay solicitudes de PAT en la organización.

