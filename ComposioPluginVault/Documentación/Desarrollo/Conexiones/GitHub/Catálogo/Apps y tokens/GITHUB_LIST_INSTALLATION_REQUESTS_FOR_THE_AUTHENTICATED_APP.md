---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_INSTALLATION_REQUESTS_FOR_THE_AUTHENTICATED_APP"
nombre: "Solicitudes de instalación de la app"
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
  - "Solicitudes de instalación de la app"
---

# Solicitudes de instalación de la app

Tool `GITHUB_LIST_INSTALLATION_REQUESTS_FOR_THE_AUTHENTICATED_APP` · lectura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_INSTALLATION_REQUESTS_FOR_THE_AUTHENTICATED_APP`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con la primera solicitud cuando exista JWT de app
- **Limitaciones**: Responde 401 en `/app/installation-requests`: «A JSON web token could not be decoded». El endpoint exige un JWT firmado con la clave privada de la app.

Lista las solicitudes de instalación pendientes de aprobación para la GitHub App autenticada.

Sin ejemplo: no hay JWT de GitHub App configurado.

