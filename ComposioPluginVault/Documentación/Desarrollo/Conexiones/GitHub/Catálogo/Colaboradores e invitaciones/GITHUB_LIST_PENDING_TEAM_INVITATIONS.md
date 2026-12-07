---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PENDING_TEAM_INVITATIONS"
nombre: "Invitaciones pendientes de un equipo"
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
  - "Invitaciones pendientes de un equipo"
---

# Invitaciones pendientes de un equipo

Tool `GITHUB_LIST_PENDING_TEAM_INVITATIONS` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PENDING_TEAM_INVITATIONS`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el primer invitado cuando el equipo tenga invitaciones
- **Limitaciones**: Devuelve 404 en `/orgs/SiberIA-Solutions/teams/developers/invitations`. La organización no tiene equipos (`GITHUB_LIST_TEAMS` devuelve `teams: []`), así que cualquier `team_slug` acaba en 404.

Lista las invitaciones a un equipo concreto que todavía no se han aceptado.

Sin ejemplo: la organización no tiene equipos ni invitaciones de equipo.

