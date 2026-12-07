---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_LIST_SELECTED_REPOS_FOR_ORG_VARIABLE"
nombre: "Repositorios con acceso a una variable de organización"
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
  - "Repositorios con acceso a una variable de organización"
---

# Repositorios con acceso a una variable de organización

Tool `GITHUB_AGENTS_LIST_SELECTED_REPOS_FOR_ORG_VARIABLE` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_LIST_SELECTED_REPOS_FOR_ORG_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la cuenta tenga acceso; hoy la lectura está bloqueada o vacía
- **Limitaciones**: Devuelve 404: las variables de agente no están disponibles en esta organización.

Sin ejemplo: la organización no tiene variables de agente.
