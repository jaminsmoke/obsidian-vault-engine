---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_LIST_REPO_ORGANIZATION_SECRETS"
nombre: "Secretos de organización visibles en el repositorio"
familia: "Agentes y automatizaciones"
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
  - "Secretos de organización visibles en el repositorio"
---

# Secretos de organización visibles en el repositorio

Tool `GITHUB_AGENTS_LIST_REPO_ORGANIZATION_SECRETS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_LIST_REPO_ORGANIZATION_SECRETS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 422 `Validation Failed`: el repositorio no pertenece a ninguna organización, así que no hay secretos de organización que listar.

Sin ejemplo: el repositorio no pertenece a una organización.
