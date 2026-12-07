---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORIES_ACCESSIBLE_TO_THE_APP_INSTALLATION"
nombre: "Repositorios accesibles a una instalación"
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
  - "Repositorios accesibles a una instalación"
---

# Repositorios accesibles a una instalación

Tool `GITHUB_LIST_REPOSITORIES_ACCESSIBLE_TO_THE_APP_INSTALLATION` · lectura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORIES_ACCESSIBLE_TO_THE_APP_INSTALLATION`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el primer repositorio cuando exista token de instalación
- **Limitaciones**: Responde 403 en `/installation/repositories`: «You must authenticate with an installation access token in order to list repositories for an installation».

Lista los repositorios a los que tiene acceso una instalación concreta de la GitHub App.

Sin ejemplo: el token actual no es un token de instalación.

