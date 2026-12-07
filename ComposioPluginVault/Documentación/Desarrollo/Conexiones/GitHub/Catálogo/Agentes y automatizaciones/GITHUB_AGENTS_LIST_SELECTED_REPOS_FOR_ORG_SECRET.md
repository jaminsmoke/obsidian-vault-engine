---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_LIST_SELECTED_REPOS_FOR_ORG_SECRET"
nombre: "Repositorios con acceso a un secreto de organización"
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
  - "Repositorios con acceso a un secreto de organización"
---

# Repositorios con acceso a un secreto de organización

Tool `GITHUB_AGENTS_LIST_SELECTED_REPOS_FOR_ORG_SECRET` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_LIST_SELECTED_REPOS_FOR_ORG_SECRET`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 403 por falta de administración de la organización.

Sin ejemplo: falta administración de la organización.
