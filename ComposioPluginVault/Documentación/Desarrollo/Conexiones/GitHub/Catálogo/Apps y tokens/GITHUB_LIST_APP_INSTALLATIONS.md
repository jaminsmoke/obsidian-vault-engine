---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_APP_INSTALLATIONS"
nombre: "Instalaciones de la GitHub App"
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
  - "Instalaciones de la GitHub App"
---

# Instalaciones de la GitHub App

Tool `GITHUB_LIST_APP_INSTALLATIONS` · lectura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_APP_INSTALLATIONS`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con la primera instalación cuando exista token de app
- **Limitaciones**: Responde 403 en `/user/installations`: «You must authenticate with an access token authorized to a GitHub App in order to list installations». Un PAT clásico no sirve para este endpoint.

Lista las instalaciones de la GitHub App accesibles al token de usuario que la autorizó.

Sin ejemplo: el token actual no está autorizado por una GitHub App.

