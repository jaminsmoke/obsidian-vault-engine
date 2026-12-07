---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_LIST_PENDING_INVITATIONS"
nombre: "Invitaciones pendientes de una organización"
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
  - "Invitaciones pendientes de una organización"
---

# Invitaciones pendientes de una organización

Tool `GITHUB_ORGS_LIST_PENDING_INVITATIONS` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_LIST_PENDING_INVITATIONS`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el primer invitado cuando exista una invitación pendiente
- **Limitaciones**: `SiberIA-Solutions` devuelve `details: []`: no hay invitaciones pendientes, así que el ejemplo se quedaría sin datos.

Lista las invitaciones a la organización que siguen sin aceptarse, con filtros por rol (`admin`, `direct_member`, `billing_manager`) y por origen (`member`, `scim`).

Sin ejemplo: la organización no tiene invitaciones pendientes.

