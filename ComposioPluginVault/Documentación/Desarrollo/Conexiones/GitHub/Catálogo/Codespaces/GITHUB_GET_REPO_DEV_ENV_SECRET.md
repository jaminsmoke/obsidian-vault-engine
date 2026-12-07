---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPO_DEV_ENV_SECRET"
nombre: "Secreto de Codespaces de un repositorio"
familia: "Codespaces"
tipo: "lectura"
bloque_recomendado:
  - fields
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
  - "Secreto de Codespaces de un repositorio"
---

# Secreto de Codespaces de un repositorio

Tool `GITHUB_GET_REPO_DEV_ENV_SECRET` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPO_DEV_ENV_SECRET`
- **Familia**: Codespaces
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando el repositorio tenga el secreto
- **Limitaciones**: Devuelve 404 porque el repositorio no tiene secretos de Codespaces: el listado del mismo repositorio da `total_count: 0`, así que cualquier nombre concreto acaba en `Not Found`.

Lee los metadatos de un secreto de Codespaces del repositorio, sin su valor.

Sin ejemplo: el repositorio no tiene secretos de Codespaces y la API responde 404.
