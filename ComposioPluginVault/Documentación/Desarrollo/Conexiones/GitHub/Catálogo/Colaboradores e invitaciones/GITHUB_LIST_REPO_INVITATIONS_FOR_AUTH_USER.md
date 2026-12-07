---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPO_INVITATIONS_FOR_AUTH_USER"
nombre: "Invitaciones de repositorio del usuario autenticado"
familia: "Colaboradores e invitaciones"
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
  - "Invitaciones de repositorio del usuario autenticado"
---

# Invitaciones de repositorio del usuario autenticado

Tool `GITHUB_LIST_REPO_INVITATIONS_FOR_AUTH_USER` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPO_INVITATIONS_FOR_AUTH_USER`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con la primera invitación recibida
- **Limitaciones**: Devuelve `invitations: []`: la cuenta autenticada no tiene invitaciones a repositorios sin responder.

Lista las invitaciones a repositorios que esperan respuesta de la cuenta autenticada.

Sin ejemplo: la cuenta no tiene invitaciones pendientes.

