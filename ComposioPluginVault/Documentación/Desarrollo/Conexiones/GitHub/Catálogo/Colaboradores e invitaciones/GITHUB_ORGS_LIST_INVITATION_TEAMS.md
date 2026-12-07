---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_LIST_INVITATION_TEAMS"
nombre: "Equipos de una invitación de organización"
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
  - "Equipos de una invitación de organización"
---

# Equipos de una invitación de organización

Tool `GITHUB_ORGS_LIST_INVITATION_TEAMS` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_LIST_INVITATION_TEAMS`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el primer equipo cuando la invitación exista
- **Limitaciones**: Con `invitation_id: 1` la API responde 404 en `/orgs/SiberIA-Solutions/invitations/1/teams`. La organización no tiene invitaciones pendientes (`GITHUB_ORGS_LIST_PENDING_INVITATIONS` devuelve `details: []`), así que no hay un id real que consultar.

Lista los equipos a los que se unirá la persona invitada cuando acepte la invitación a la organización.

Sin ejemplo: no existe una invitación pendiente de la que sacar el `invitation_id`.

